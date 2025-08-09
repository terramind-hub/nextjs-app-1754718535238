'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GoalTracker } from '@/components/GoalTracker';
import { GOAL_TYPES, SAMPLE_GOALS, getActiveGoals, getCompletedGoals } from '@/lib/data';
import { formatDate, formatWeight, formatNumber, calculateProgress, getProgressColor, generateId } from '@/lib/utils';
import { Target, Plus, Calendar, TrendingUp, CheckCircle, Clock, Edit, Trash2, Trophy, Flame, Weight, Activity, BarChart3, Filter, Search, Star, AlertCircle, ArrowUp, ArrowDown } from 'lucide-react';

interface Goal {
  id: string;
  title: string;
  description: string;
  type: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline: string;
  status: 'active' | 'completed' | 'paused';
  priority: 'low' | 'medium' | 'high';
  category: string;
  createdAt: string;
  completedAt?: string;
}

interface GoalFormData {
  title: string;
  description: string;
  type: string;
  targetValue: string;
  deadline: string;
  priority: 'low' | 'medium' | 'high';
  category: string;
}

interface GoalsPageProps {}

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(SAMPLE_GOALS);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('deadline');
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [formData, setFormData] = useState<GoalFormData>({
    title: '',
    description: '',
    type: '',
    targetValue: '',
    deadline: '',
    priority: 'medium',
    category: ''
  });

  // Filter and sort goals
  const filteredGoals = useMemo(() => {
    let filtered = goals.filter(goal => {
      const matchesSearch = goal.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           goal.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === 'all' || goal.status === filterStatus;
      const matchesPriority = filterPriority === 'all' || goal.priority === filterPriority;
      const matchesCategory = filterCategory === 'all' || goal.category === filterCategory;
      
      return matchesSearch && matchesStatus && matchesPriority && matchesCategory;
    });

    // Sort goals
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'deadline':
          return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 };
          return priorityOrder[b.priority] - priorityOrder[a.priority];
        case 'progress':
          const progressA = calculateProgress(a.currentValue, a.targetValue);
          const progressB = calculateProgress(b.currentValue, b.targetValue);
          return progressB - progressA;
        case 'created':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        default:
          return 0;
      }
    });

    return filtered;
  }, [goals, searchTerm, filterStatus, filterPriority, filterCategory, sortBy]);

  // Goal statistics
  const goalStats = useMemo(() => {
    const activeGoals = goals.filter(g => g.status === 'active');
    const completedGoals = goals.filter(g => g.status === 'completed');
    const overdue = activeGoals.filter(g => new Date(g.deadline) < new Date());
    const dueThisWeek = activeGoals.filter(g => {
      const deadline = new Date(g.deadline);
      const now = new Date();
      const weekFromNow = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
      return deadline >= now && deadline <= weekFromNow;
    });

    const totalProgress = activeGoals.reduce((sum, goal) => {
      return sum + calculateProgress(goal.currentValue, goal.targetValue);
    }, 0);
    const averageProgress = activeGoals.length > 0 ? totalProgress / activeGoals.length : 0;

    return {
      total: goals.length,
      active: activeGoals.length,
      completed: completedGoals.length,
      overdue: overdue.length,
      dueThisWeek: dueThisWeek.length,
      averageProgress
    };
  }, [goals]);

  const handleCreateGoal = () => {
    if (!formData.title || !formData.type || !formData.targetValue || !formData.deadline) {
      return;
    }

    const newGoal: Goal = {
      id: generateId(),
      title: formData.title,
      description: formData.description,
      type: formData.type,
      targetValue: parseFloat(formData.targetValue),
      currentValue: 0,
      unit: getUnitForType(formData.type),
      deadline: formData.deadline,
      status: 'active',
      priority: formData.priority,
      category: formData.category || formData.type,
      createdAt: new Date().toISOString()
    };

    setGoals([...goals, newGoal]);
    resetForm();
    setIsCreateDialogOpen(false);
  };

  const handleUpdateGoal = () => {
    if (!editingGoal || !formData.title || !formData.type || !formData.targetValue || !formData.deadline) {
      return;
    }

    const updatedGoal: Goal = {
      ...editingGoal,
      title: formData.title,
      description: formData.description,
      type: formData.type,
      targetValue: parseFloat(formData.targetValue),
      unit: getUnitForType(formData.type),
      deadline: formData.deadline,
      priority: formData.priority,
      category: formData.category || formData.type
    };

    setGoals(goals.map(g => g.id === editingGoal.id ? updatedGoal : g));
    resetForm();
    setEditingGoal(null);
  };

  const handleDeleteGoal = (goalId: string) => {
    setGoals(goals.filter(g => g.id !== goalId));
  };

  const handleCompleteGoal = (goalId: string) => {
    setGoals(goals.map(g => 
      g.id === goalId 
        ? { ...g, status: 'completed' as const, completedAt: new Date().toISOString(), currentValue: g.targetValue }
        : g
    ));
  };

  const updateGoalProgress = (goalId: string, newValue: number) => {
    setGoals(goals.map(g => 
      g.id === goalId 
        ? { ...g, currentValue: Math.max(0, newValue) }
        : g
    ));
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      type: '',
      targetValue: '',
      deadline: '',
      priority: 'medium',
      category: ''
    });
  };

  const startEdit = (goal: Goal) => {
    setEditingGoal(goal);
    setFormData({
      title: goal.title,
      description: goal.description,
      type: goal.type,
      targetValue: goal.targetValue.toString(),
      deadline: goal.deadline,
      priority: goal.priority,
      category: goal.category
    });
  };

  const getGoalIcon = (type: string) => {
    const icons: Record<string, any> = {
      weight_loss: Weight,
      weight_gain: Weight,
      muscle_gain: Activity,
      endurance: Activity,
      strength: Flame,
      flexibility: Target,
      general: Target
    };
    return icons[type] || Target;
  };

  const getGoalTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      weight_loss: 'Weight Loss',
      weight_gain: 'Weight Gain',
      muscle_gain: 'Muscle Gain',
      endurance: 'Endurance',
      strength: 'Strength',
      flexibility: 'Flexibility',
      general: 'General Fitness'
    };
    return labels[type] || type;
  };

  const getUnitForType = (type: string) => {
    const units: Record<string, string> = {
      weight_loss: 'lbs',
      weight_gain: 'lbs',
      muscle_gain: 'lbs',
      endurance: 'minutes',
      strength: 'lbs',
      flexibility: 'degrees',
      general: 'points'
    };
    return units[type] || 'units';
  };

  const isGoalOverdue = (deadline: string) => {
    return new Date(deadline) < new Date();
  };

  const getPriorityColor = (priority: string) => {
    const colors = {
      low: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
      high: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300'
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const getStatusColor = (status: string) => {
    const colors = {
      active: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
      completed: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300',
      paused: 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300'
    };
    return colors[status as keyof typeof colors] || colors.active;
  };

  const categories = Array.from(new Set(goals.map(g => g.category)));

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Goals</h1>
          <p className="text-muted-foreground">Set, track, and achieve your fitness goals</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => resetForm()}>
              <Plus className="h-4 w-4 mr-2" />
              New Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
              <DialogDescription>
                Set a new fitness goal to track your progress
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Goal Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g., Lose 10 pounds"
                />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe your goal..."
                  rows={3}
                />
              </div>
              <div>
                <Label htmlFor="type">Goal Type</Label>
                <Select value={formData.type} onValueChange={(value) => setFormData({ ...formData, type: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select goal type" />
                  </SelectTrigger>
                  <SelectContent>
                    {GOAL_TYPES.map((type) => (
                      <SelectItem key={type.id} value={type.id}>
                        {type.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="targetValue">Target Value</Label>
                <Input
                  id="targetValue"
                  type="number"
                  value={formData.targetValue}
                  onChange={(e) => setFormData({ ...formData, targetValue: e.target.value })}
                  placeholder="Enter target value"
                />
              </div>
              <div>
                <Label htmlFor="deadline">Deadline</Label>
                <Input
                  id="deadline"
                  type="date"
                  value={formData.deadline}
                  onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="priority">Priority</Label>
                <Select value={formData.priority} onValueChange={(value: 'low' | 'medium' | 'high') => setFormData({ ...formData, priority: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-2">
                <Button onClick={handleCreateGoal} className="flex-1">
                  Create Goal
                </Button>
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Goal Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Goals</p>
                <p className="text-2xl font-bold">{goalStats.total}</p>
              </div>
              <Target className="h-8 w-8 text-muted-foreground" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Goals</p>
                <p className="text-2xl font-bold">{goalStats.active}</p>
              </div>
              <Activity className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <p className="text-2xl font-bold">{goalStats.completed}</p>
              </div>
              <Trophy className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Average Progress</p>
                <p className="text-2xl font-bold">{formatNumber(goalStats.averageProgress)}%</p>
              </div>
              <BarChart3 className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search goals..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterPriority} onValueChange={setFilterPriority}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterCategory} onValueChange={setFilterCategory}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="deadline">Deadline</SelectItem>
                  <SelectItem value="priority">Priority</SelectItem>
                  <SelectItem value="progress">Progress</SelectItem>
                  <SelectItem value="created">Created</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Goals List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredGoals.map((goal) => {
          const progress = calculateProgress(goal.currentValue, goal.targetValue);
          const progressColor = getProgressColor(progress);
          const Icon = getGoalIcon(goal.type);
          const isOverdue = isGoalOverdue(goal.deadline) && goal.status === 'active';

          return (
            <Card key={goal.id} className={`relative ${isOverdue ? 'border-red-200 dark:border-red-800' : ''}`}>
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-lg">{goal.title}</CardTitle>
                      <CardDescription>{goal.description}</CardDescription>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => startEdit(goal)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-md">
                        <DialogHeader>
                          <DialogTitle>Edit Goal</DialogTitle>
                          <DialogDescription>
                            Update your goal details
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="edit-title">Goal Title</Label>
                            <Input
                              id="edit-title"
                              value={formData.title}
                              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                              placeholder="e.g., Lose 10 pounds"
                            />
                          </div>
                          <div>
                            <Label htmlFor="edit-description">Description</Label>
                            <Textarea
                              id="edit-description"
                              value={formData.description}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              placeholder="Describe your goal..."
                              rows={3}
                            />
                          </div>
                          <div>
                            <Label htmlFor="edit-targetValue">Target Value</Label>
                            <Input
                              id="edit-targetValue"
                              type="number"
                              value={formData.targetValue}
                              onChange={(e) => setFormData({ ...formData, targetValue: e.target.value })}
                              placeholder="Enter target value"
                            />
                          </div>
                          <div>
                            <Label htmlFor="edit-deadline">Deadline</Label>
                            <Input
                              id="edit-deadline"
                              type="date"
                              value={formData.deadline}
                              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label htmlFor="edit-priority">Priority</Label>
                            <Select value={formData.priority} onValueChange={(value: 'low' | 'medium' | 'high') => setFormData({ ...formData, priority: value })}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="low">Low</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="high">High</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex gap-2">
                            <Button onClick={handleUpdateGoal} className="flex-1">
                              Update Goal
                            </Button>
                            <Button variant="outline" onClick={() => setEditingGoal(null)}>
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteGoal(goal.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge className={getStatusColor(goal.status)}>
                    {goal.status}
                  </Badge>
                  <Badge className={getPriorityColor(goal.priority)}>
                    {goal.priority} priority
                  </Badge>
                  <Badge variant="outline">
                    {getGoalTypeLabel(goal.type)}
                  </Badge>
                  {isOverdue && (
                    <Badge variant="destructive">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      Overdue
                    </Badge>
                  )}
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{formatNumber(progress)}%</span>
                  </div>
                  <Progress value={progress} className="h-2" />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{formatNumber(goal.currentValue)} {goal.unit}</span>
                    <span>{formatNumber(goal.targetValue)} {goal.unit}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span>Due: {formatDate(goal.deadline)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    <span>Created: {formatDate(goal.createdAt)}</span>
                  </div>
                </div>

                {goal.status === 'active' && (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateGoalProgress(goal.id, goal.currentValue + 1)}
                      className="flex-1"
                    >
                      <ArrowUp className="h-4 w-4 mr-1" />
                      Update Progress
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleCompleteGoal(goal.id)}
                      className="flex-1"
                    >
                      <CheckCircle className="h-4 w-4 mr-1" />
                      Complete
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredGoals.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <Target className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No goals found</h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm || filterStatus !== 'all' || filterPriority !== 'all' || filterCategory !== 'all'
                ? 'Try adjusting your filters or search terms'
                : 'Create your first fitness goal to start tracking your progress'}
            </p>
            <Button onClick={() => setIsCreateDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Create Goal
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Goal Tracker Component */}
      <GoalTracker />
    </div>
  );
}