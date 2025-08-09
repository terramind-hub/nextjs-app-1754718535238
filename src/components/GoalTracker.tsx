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
import { GOAL_TYPES, SAMPLE_GOALS, getActiveGoals, getCompletedGoals } from '@/lib/data';
import { formatDate, formatWeight, formatNumber, calculateProgress, getProgressColor, generateId } from '@/lib/utils';
import { Target, Plus, Calendar, TrendingUp, CheckCircle, Clock, Edit, Trash2, Trophy, Flame, Weight, Activity } from 'lucide-react';

interface Goal {
  id: string;
  title: string;
  description: string;
  type: string;
  targetValue: number;
  currentValue: number;
  unit: string;
  targetDate: string;
  createdAt: string;
  completed: boolean;
  completedAt?: string;
}

interface GoalFormData {
  title: string;
  description: string;
  type: string;
  targetValue: number;
  unit: string;
  targetDate: string;
}

interface GoalTrackerProps {
  onGoalCreate?: (goal: Goal) => void;
  onGoalUpdate?: (goal: Goal) => void;
  onGoalDelete?: (goalId: string) => void;
}

export default function GoalTracker({ onGoalCreate, onGoalUpdate, onGoalDelete }: GoalTrackerProps) {
  const [goals, setGoals] = useState<Goal[]>(SAMPLE_GOALS);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);
  const [formData, setFormData] = useState<GoalFormData>({
    title: '',
    description: '',
    type: 'weight_loss',
    targetValue: 0,
    unit: 'kg',
    targetDate: ''
  });

  const activeGoals = useMemo(() => goals.filter(goal => !goal.completed), [goals]);
  const completedGoals = useMemo(() => goals.filter(goal => goal.completed), [goals]);

  const handleCreateGoal = () => {
    if (!formData.title || !formData.targetValue || !formData.targetDate) return;

    const newGoal: Goal = {
      id: generateId(),
      title: formData.title,
      description: formData.description,
      type: formData.type,
      targetValue: formData.targetValue,
      currentValue: 0,
      unit: formData.unit,
      targetDate: formData.targetDate,
      createdAt: new Date().toISOString(),
      completed: false
    };

    setGoals(prev => [...prev, newGoal]);
    onGoalCreate?.(newGoal);
    resetForm();
    setIsCreateDialogOpen(false);
  };

  const handleUpdateGoal = () => {
    if (!editingGoal || !formData.title || !formData.targetValue || !formData.targetDate) return;

    const updatedGoal: Goal = {
      ...editingGoal,
      title: formData.title,
      description: formData.description,
      type: formData.type,
      targetValue: formData.targetValue,
      unit: formData.unit,
      targetDate: formData.targetDate
    };

    setGoals(prev => prev.map(goal => goal.id === editingGoal.id ? updatedGoal : goal));
    onGoalUpdate?.(updatedGoal);
    resetForm();
    setEditingGoal(null);
  };

  const handleDeleteGoal = (goalId: string) => {
    setGoals(prev => prev.filter(goal => goal.id !== goalId));
    onGoalDelete?.(goalId);
  };

  const handleCompleteGoal = (goalId: string) => {
    setGoals(prev => prev.map(goal => 
      goal.id === goalId 
        ? { ...goal, completed: true, completedAt: new Date().toISOString() }
        : goal
    ));
  };

  const updateGoalProgress = (goalId: string, newValue: number) => {
    setGoals(prev => prev.map(goal => 
      goal.id === goalId 
        ? { ...goal, currentValue: newValue }
        : goal
    ));
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      type: 'weight_loss',
      targetValue: 0,
      unit: 'kg',
      targetDate: ''
    });
  };

  const startEdit = (goal: Goal) => {
    setEditingGoal(goal);
    setFormData({
      title: goal.title,
      description: goal.description,
      type: goal.type,
      targetValue: goal.targetValue,
      unit: goal.unit,
      targetDate: goal.targetDate
    });
  };

  const getGoalIcon = (type: string) => {
    switch (type) {
      case 'weight_loss':
      case 'weight_gain':
        return Weight;
      case 'muscle_gain':
        return Activity;
      case 'endurance':
        return Clock;
      case 'strength':
        return TrendingUp;
      case 'calories':
        return Flame;
      default:
        return Target;
    }
  };

  const getGoalTypeLabel = (type: string) => {
    return GOAL_TYPES.find(gt => gt.value === type)?.label || type;
  };

  const getUnitForType = (type: string) => {
    switch (type) {
      case 'weight_loss':
      case 'weight_gain':
        return 'kg';
      case 'muscle_gain':
        return 'kg';
      case 'endurance':
        return 'minutes';
      case 'strength':
        return 'kg';
      case 'calories':
        return 'kcal';
      default:
        return 'units';
    }
  };

  const isGoalOverdue = (targetDate: string) => {
    return new Date(targetDate) < new Date() && !completedGoals.some(g => g.targetDate === targetDate);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Goal Tracker</h2>
          <p className="text-muted-foreground">Set and track your fitness goals</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              New Goal
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
              <DialogDescription>
                Set a new fitness goal to track your progress.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="title">Goal Title</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="e.g., Lose 10kg"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="type">Goal Type</Label>
                <Select
                  value={formData.type}
                  onValueChange={(value) => {
                    const unit = getUnitForType(value);
                    setFormData(prev => ({ ...prev, type: value, unit }));
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {GOAL_TYPES.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="grid gap-2">
                  <Label htmlFor="targetValue">Target Value</Label>
                  <Input
                    id="targetValue"
                    type="number"
                    value={formData.targetValue || ''}
                    onChange={(e) => setFormData(prev => ({ ...prev, targetValue: Number(e.target.value) }))}
                    placeholder="0"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="unit">Unit</Label>
                  <Input
                    id="unit"
                    value={formData.unit}
                    onChange={(e) => setFormData(prev => ({ ...prev, unit: e.target.value }))}
                    placeholder="kg"
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="targetDate">Target Date</Label>
                <Input
                  id="targetDate"
                  type="date"
                  value={formData.targetDate}
                  onChange={(e) => setFormData(prev => ({ ...prev, targetDate: e.target.value }))}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description (Optional)</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe your goal..."
                  rows={3}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateGoal}>Create Goal</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Goal Statistics */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Goals</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeGoals.length}</div>
            <p className="text-xs text-muted-foreground">
              Currently tracking
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed Goals</CardTitle>
            <Trophy className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedGoals.length}</div>
            <p className="text-xs text-muted-foreground">
              Successfully achieved
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Success Rate</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {goals.length > 0 ? Math.round((completedGoals.length / goals.length) * 100) : 0}%
            </div>
            <p className="text-xs text-muted-foreground">
              Goal completion rate
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Goals Tabs */}
      <Tabs defaultValue="active" className="space-y-4">
        <TabsList>
          <TabsTrigger value="active">Active Goals ({activeGoals.length})</TabsTrigger>
          <TabsTrigger value="completed">Completed ({completedGoals.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-4">
          {activeGoals.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Target className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Active Goals</h3>
                <p className="text-muted-foreground text-center mb-4">
                  Start by creating your first fitness goal to track your progress.
                </p>
                <Button onClick={() => setIsCreateDialogOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Goal
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {activeGoals.map((goal) => {
                const progress = calculateProgress(goal.currentValue, goal.targetValue);
                const progressColor = getProgressColor(progress);
                const Icon = getGoalIcon(goal.type);
                const isOverdue = isGoalOverdue(goal.targetDate);

                return (
                  <Card key={goal.id} className={isOverdue ? 'border-destructive' : ''}>
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg bg-${progressColor}-100 text-${progressColor}-600`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{goal.title}</CardTitle>
                            <CardDescription>{goal.description}</CardDescription>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {isOverdue && (
                            <Badge variant="destructive">Overdue</Badge>
                          )}
                          <Badge variant="outline">
                            {getGoalTypeLabel(goal.type)}
                          </Badge>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => startEdit(goal)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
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
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span className="font-medium">
                            {formatNumber(goal.currentValue)} / {formatNumber(goal.targetValue)} {goal.unit}
                          </span>
                        </div>
                        <Progress value={progress} className="h-2" />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{Math.round(progress)}% complete</span>
                          <span>Target: {formatDate(goal.targetDate)}</span>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          placeholder={`Current ${goal.unit}`}
                          value={goal.currentValue || ''}
                          onChange={(e) => updateGoalProgress(goal.id, Number(e.target.value))}
                          className="flex-1"
                        />
                        <Button
                          variant="outline"
                          onClick={() => handleCompleteGoal(goal.id)}
                          disabled={progress < 100}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Complete
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {completedGoals.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Trophy className="h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No Completed Goals</h3>
                <p className="text-muted-foreground text-center">
                  Complete your first goal to see it here.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-4">
              {completedGoals.map((goal) => {
                const Icon = getGoalIcon(goal.type);

                return (
                  <Card key={goal.id} className="border-green-200 bg-green-50">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-green-100 text-green-600">
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <CardTitle className="text-lg flex items-center gap-2">
                              {goal.title}
                              <CheckCircle className="h-5 w-5 text-green-600" />
                            </CardTitle>
                            <CardDescription>{goal.description}</CardDescription>
                          </div>
                        </div>
                        <Badge variant="outline" className="bg-green-100 text-green-700 border-green-200">
                          {getGoalTypeLabel(goal.type)}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Target achieved:</span>
                        <span className="font-medium">
                          {formatNumber(goal.targetValue)} {goal.unit}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Completed on:</span>
                        <span>{goal.completedAt ? formatDate(goal.completedAt) : 'Unknown'}</span>
                      </div>
                      <Progress value={100} className="h-2" />
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Edit Goal Dialog */}
      <Dialog open={!!editingGoal} onOpenChange={(open) => !open && setEditingGoal(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Goal</DialogTitle>
            <DialogDescription>
              Update your goal details and target.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="edit-title">Goal Title</Label>
              <Input
                id="edit-title"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                placeholder="e.g., Lose 10kg"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-type">Goal Type</Label>
              <Select
                value={formData.type}
                onValueChange={(value) => {
                  const unit = getUnitForType(value);
                  setFormData(prev => ({ ...prev, type: value, unit }));
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {GOAL_TYPES.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="grid gap-2">
                <Label htmlFor="edit-targetValue">Target Value</Label>
                <Input
                  id="edit-targetValue"
                  type="number"
                  value={formData.targetValue || ''}
                  onChange={(e) => setFormData(prev => ({ ...prev, targetValue: Number(e.target.value) }))}
                  placeholder="0"
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="edit-unit">Unit</Label>
                <Input
                  id="edit-unit"
                  value={formData.unit}
                  onChange={(e) => setFormData(prev => ({ ...prev, unit: e.target.value }))}
                  placeholder="kg"
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-targetDate">Target Date</Label>
              <Input
                id="edit-targetDate"
                type="date"
                value={formData.targetDate}
                onChange={(e) => setFormData(prev => ({ ...prev, targetDate: e.target.value }))}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="edit-description">Description (Optional)</Label>
              <Textarea
                id="edit-description"
                value={formData.description}
                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                placeholder="Describe your goal..."
                rows={3}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setEditingGoal(null)}>
              Cancel
            </Button>
            <Button onClick={handleUpdateGoal}>Update Goal</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}