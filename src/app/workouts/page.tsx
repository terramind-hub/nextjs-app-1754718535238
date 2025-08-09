'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import WorkoutForm from '@/components/WorkoutForm';
import { SAMPLE_WORKOUTS, getWorkoutsByDateRange, getWorkoutStats } from '@/lib/data';
import { formatDate, formatDuration, formatNumber, getCurrentWeek, getCurrentMonth } from '@/lib/utils';
import { 
  Plus, 
  Calendar, 
  Clock, 
  Flame, 
  Target, 
  TrendingUp, 
  Filter, 
  Search,
  Dumbbell,
  Activity,
  BarChart3,
  Edit,
  Trash2,
  Play,
  CheckCircle
} from 'lucide-react';

interface WorkoutPageProps {}

export default function WorkoutsPage({}: WorkoutPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingWorkout, setEditingWorkout] = useState(null);

  // Get workouts based on selected period
  const workouts = useMemo(() => {
    const now = new Date();
    let startDate: Date;
    
    switch (selectedPeriod) {
      case 'week':
        startDate = getCurrentWeek().start;
        break;
      case 'month':
        startDate = getCurrentMonth().start;
        break;
      case 'all':
      default:
        startDate = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
        break;
    }
    
    return getWorkoutsByDateRange(startDate, now);
  }, [selectedPeriod]);

  // Filter workouts based on search and category
  const filteredWorkouts = useMemo(() => {
    return workouts.filter(workout => {
      const matchesSearch = workout.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           workout.exercises.some(ex => ex.name.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || workout.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [workouts, searchTerm, selectedCategory]);

  // Get workout statistics
  const stats = useMemo(() => {
    return getWorkoutStats(filteredWorkouts);
  }, [filteredWorkouts]);

  const handleCreateWorkout = (workoutData: any) => {
    console.log('Creating workout:', workoutData);
    setIsFormOpen(false);
  };

  const handleEditWorkout = (workout: any) => {
    setEditingWorkout(workout);
    setIsFormOpen(true);
  };

  const handleDeleteWorkout = (workoutId: string) => {
    console.log('Deleting workout:', workoutId);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      strength: 'bg-blue-500',
      cardio: 'bg-red-500',
      flexibility: 'bg-green-500',
      sports: 'bg-purple-500',
      other: 'bg-gray-500'
    };
    return colors[category as keyof typeof colors] || colors.other;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'in-progress':
        return 'bg-yellow-500';
      case 'planned':
        return 'bg-blue-500';
      default:
        return 'bg-gray-500';
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Workouts</h1>
          <p className="text-muted-foreground">Track and manage your workout sessions</p>
        </div>
        
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => setEditingWorkout(null)}>
              <Plus className="h-4 w-4 mr-2" />
              New Workout
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingWorkout ? 'Edit Workout' : 'Create New Workout'}
              </DialogTitle>
              <DialogDescription>
                {editingWorkout 
                  ? 'Update your workout details and exercises'
                  : 'Plan your workout by adding exercises and setting targets'
                }
              </DialogDescription>
            </DialogHeader>
            <WorkoutForm
              initialData={editingWorkout}
              onSubmit={handleCreateWorkout}
              onCancel={() => setIsFormOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Workouts</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalWorkouts}</div>
            <p className="text-xs text-muted-foreground">
              This {selectedPeriod}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Duration</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatDuration(stats.totalDuration)}</div>
            <p className="text-xs text-muted-foreground">
              Avg: {formatDuration(stats.averageDuration)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Calories Burned</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{formatNumber(stats.totalCalories)}</div>
            <p className="text-xs text-muted-foreground">
              Avg: {formatNumber(stats.averageCalories)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completion Rate</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round((filteredWorkouts.filter(w => w.status === 'completed').length / filteredWorkouts.length) * 100) || 0}%
            </div>
            <Progress 
              value={(filteredWorkouts.filter(w => w.status === 'completed').length / filteredWorkouts.length) * 100 || 0} 
              className="mt-2"
            />
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filter Workouts</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search workouts or exercises..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="strength">Strength</SelectItem>
                <SelectItem value="cardio">Cardio</SelectItem>
                <SelectItem value="flexibility">Flexibility</SelectItem>
                <SelectItem value="sports">Sports</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>

            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-full sm:w-32">
                <SelectValue placeholder="Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Workouts List */}
      <div className="space-y-4">
        {filteredWorkouts.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Dumbbell className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No workouts found</h3>
              <p className="text-muted-foreground text-center mb-4">
                {searchTerm || selectedCategory !== 'all' 
                  ? 'Try adjusting your filters or search terms'
                  : 'Start by creating your first workout'
                }
              </p>
              {!searchTerm && selectedCategory === 'all' && (
                <Button onClick={() => setIsFormOpen(true)}>
                  <Plus className="h-4 w-4 mr-2" />
                  Create Workout
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {filteredWorkouts.map((workout) => (
              <Card key={workout.id} className="hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <CardTitle className="text-lg">{workout.name}</CardTitle>
                        <Badge 
                          variant="secondary" 
                          className={`${getCategoryColor(workout.category)} text-white`}
                        >
                          {workout.category}
                        </Badge>
                        <Badge 
                          variant="outline"
                          className={`${getStatusColor(workout.status)} text-white border-0`}
                        >
                          {workout.status}
                        </Badge>
                      </div>
                      <CardDescription>
                        {formatDate(new Date(workout.date))} • {formatDuration(workout.duration)} • {formatNumber(workout.caloriesBurned)} calories
                      </CardDescription>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEditWorkout(workout)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeleteWorkout(workout.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="space-y-4">
                    {workout.notes && (
                      <p className="text-sm text-muted-foreground">{workout.notes}</p>
                    )}
                    
                    <div>
                      <h4 className="font-medium mb-2">Exercises ({workout.exercises.length})</h4>
                      <div className="grid gap-2">
                        {workout.exercises.slice(0, 3).map((exercise, index) => (
                          <div key={index} className="flex justify-between items-center text-sm bg-muted/50 rounded p-2">
                            <span className="font-medium">{exercise.name}</span>
                            <span className="text-muted-foreground">
                              {exercise.sets} sets × {exercise.reps} reps
                              {exercise.weight && ` @ ${exercise.weight}kg`}
                            </span>
                          </div>
                        ))}
                        {workout.exercises.length > 3 && (
                          <div className="text-sm text-muted-foreground text-center py-1">
                            +{workout.exercises.length - 3} more exercises
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}