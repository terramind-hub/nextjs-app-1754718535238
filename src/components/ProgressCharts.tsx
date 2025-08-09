'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { SAMPLE_PROGRESS_DATA, SAMPLE_WORKOUTS, SAMPLE_GOALS } from '@/lib/data';
import { formatWeight, formatNumber, formatDate, getProgressColor, getCurrentWeek, getCurrentMonth } from '@/lib/utils';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Target, 
  Activity, 
  Weight, 
  Flame, 
  Clock,
  BarChart3,
  LineChart,
  PieChart
} from 'lucide-react';

interface ProgressChartsProps {
  className?: string;
}

interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
}

interface WeightProgress {
  date: string;
  weight: number;
  change: number;
}

interface WorkoutStats {
  date: string;
  workouts: number;
  duration: number;
  calories: number;
}

export default function ProgressCharts({ className }: ProgressChartsProps) {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');
  const [selectedMetric, setSelectedMetric] = useState<'weight' | 'workouts' | 'calories' | 'duration'>('weight');

  // Generate weight progress data
  const weightProgress = useMemo((): WeightProgress[] => {
    const data: WeightProgress[] = [];
    const startDate = new Date();
    const days = timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 365;
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(startDate);
      date.setDate(date.getDate() - i);
      
      // Simulate weight data with slight variations
      const baseWeight = 75;
      const variation = Math.sin(i / 10) * 2 + Math.random() * 1 - 0.5;
      const weight = baseWeight + variation;
      const previousWeight = i === days - 1 ? weight : data[data.length - 1]?.weight || weight;
      const change = weight - previousWeight;
      
      data.push({
        date: formatDate(date),
        weight: Number(weight.toFixed(1)),
        change: Number(change.toFixed(1))
      });
    }
    
    return data;
  }, [timeRange]);

  // Generate workout statistics
  const workoutStats = useMemo((): WorkoutStats[] => {
    const data: WorkoutStats[] = [];
    const startDate = new Date();
    const days = timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 365;
    
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date(startDate);
      date.setDate(date.getDate() - i);
      
      // Simulate workout data
      const workouts = Math.floor(Math.random() * 3); // 0-2 workouts per day
      const duration = workouts * (30 + Math.random() * 60); // 30-90 min per workout
      const calories = duration * (8 + Math.random() * 4); // 8-12 calories per minute
      
      data.push({
        date: formatDate(date),
        workouts,
        duration: Math.round(duration),
        calories: Math.round(calories)
      });
    }
    
    return data;
  }, [timeRange]);

  // Calculate summary statistics
  const summaryStats = useMemo(() => {
    const totalWorkouts = workoutStats.reduce((sum, day) => sum + day.workouts, 0);
    const totalDuration = workoutStats.reduce((sum, day) => sum + day.duration, 0);
    const totalCalories = workoutStats.reduce((sum, day) => sum + day.calories, 0);
    const averageWorkouts = totalWorkouts / workoutStats.length;
    
    const currentWeight = weightProgress[weightProgress.length - 1]?.weight || 0;
    const startWeight = weightProgress[0]?.weight || 0;
    const weightChange = currentWeight - startWeight;
    
    return {
      totalWorkouts,
      totalDuration,
      totalCalories,
      averageWorkouts: Number(averageWorkouts.toFixed(1)),
      weightChange: Number(weightChange.toFixed(1)),
      currentWeight
    };
  }, [workoutStats, weightProgress]);

  // Get chart data based on selected metric
  const getChartData = (): ChartDataPoint[] => {
    switch (selectedMetric) {
      case 'weight':
        return weightProgress.map(item => ({
          date: item.date,
          value: item.weight,
          label: `${item.weight} kg`
        }));
      case 'workouts':
        return workoutStats.map(item => ({
          date: item.date,
          value: item.workouts,
          label: `${item.workouts} workouts`
        }));
      case 'calories':
        return workoutStats.map(item => ({
          date: item.date,
          value: item.calories,
          label: `${item.calories} cal`
        }));
      case 'duration':
        return workoutStats.map(item => ({
          date: item.date,
          value: item.duration,
          label: `${item.duration} min`
        }));
      default:
        return [];
    }
  };

  const chartData = getChartData();
  const maxValue = Math.max(...chartData.map(d => d.value));
  const minValue = Math.min(...chartData.map(d => d.value));

  // Calculate goal progress
  const goalProgress = useMemo(() => {
    const activeGoals = SAMPLE_GOALS.filter(goal => goal.status === 'active');
    return activeGoals.map(goal => {
      let current = 0;
      let progress = 0;
      
      switch (goal.type) {
        case 'weight_loss':
          current = summaryStats.currentWeight;
          progress = Math.max(0, Math.min(100, ((goal.startValue - current) / (goal.startValue - goal.targetValue)) * 100));
          break;
        case 'workout_frequency':
          current = summaryStats.averageWorkouts;
          progress = Math.min(100, (current / goal.targetValue) * 100);
          break;
        case 'calories_burned':
          current = summaryStats.totalCalories;
          progress = Math.min(100, (current / goal.targetValue) * 100);
          break;
        default:
          progress = Math.random() * 100;
      }
      
      return {
        ...goal,
        currentValue: current,
        progress: Math.round(progress)
      };
    });
  }, [summaryStats]);

  return (
    <div className={className}>
      <div className="space-y-6">
        {/* Header Controls */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
          <div>
            <h2 className="text-2xl font-bold">Progress Charts</h2>
            <p className="text-muted-foreground">Track your fitness journey over time</p>
          </div>
          <div className="flex gap-2">
            <Select value={timeRange} onValueChange={(value: 'week' | 'month' | 'year') => setTimeRange(value)}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">This Week</SelectItem>
                <SelectItem value="month">This Month</SelectItem>
                <SelectItem value="year">This Year</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Summary Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Workouts</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{summaryStats.totalWorkouts}</div>
              <p className="text-xs text-muted-foreground">
                {summaryStats.averageWorkouts} avg per day
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Duration</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{Math.round(summaryStats.totalDuration / 60)}h</div>
              <p className="text-xs text-muted-foreground">
                {summaryStats.totalDuration} minutes total
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Calories Burned</CardTitle>
              <Flame className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatNumber(summaryStats.totalCalories)}</div>
              <p className="text-xs text-muted-foreground">
                {Math.round(summaryStats.totalCalories / workoutStats.length)} avg per day
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Weight Change</CardTitle>
              <Weight className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold flex items-center gap-1">
                {summaryStats.weightChange > 0 ? '+' : ''}{summaryStats.weightChange} kg
                {summaryStats.weightChange > 0 ? (
                  <TrendingUp className="h-4 w-4 text-red-500" />
                ) : summaryStats.weightChange < 0 ? (
                  <TrendingDown className="h-4 w-4 text-green-500" />
                ) : null}
              </div>
              <p className="text-xs text-muted-foreground">
                Current: {formatWeight(summaryStats.currentWeight)}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Charts */}
        <Tabs defaultValue="trends" className="space-y-4">
          <TabsList>
            <TabsTrigger value="trends" className="flex items-center gap-2">
              <LineChart className="h-4 w-4" />
              Trends
            </TabsTrigger>
            <TabsTrigger value="goals" className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Goals
            </TabsTrigger>
            <TabsTrigger value="breakdown" className="flex items-center gap-2">
              <PieChart className="h-4 w-4" />
              Breakdown
            </TabsTrigger>
          </TabsList>

          <TabsContent value="trends" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>Progress Trends</CardTitle>
                    <CardDescription>
                      Track your metrics over {timeRange === 'week' ? 'the past week' : timeRange === 'month' ? 'the past month' : 'the past year'}
                    </CardDescription>
                  </div>
                  <Select value={selectedMetric} onValueChange={(value: 'weight' | 'workouts' | 'calories' | 'duration') => setSelectedMetric(value)}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="weight">Weight</SelectItem>
                      <SelectItem value="workouts">Workouts</SelectItem>
                      <SelectItem value="calories">Calories</SelectItem>
                      <SelectItem value="duration">Duration</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Simple line chart representation */}
                  <div className="h-64 relative border rounded-lg p-4 bg-muted/20">
                    <div className="absolute inset-4 flex items-end justify-between">
                      {chartData.map((point, index) => {
                        const height = ((point.value - minValue) / (maxValue - minValue)) * 100;
                        const isLast = index === chartData.length - 1;
                        return (
                          <div key={index} className="flex flex-col items-center group relative">
                            <div 
                              className={`w-2 rounded-t transition-all duration-200 ${
                                selectedMetric === 'weight' ? 'bg-blue-500' :
                                selectedMetric === 'workouts' ? 'bg-green-500' :
                                selectedMetric === 'calories' ? 'bg-orange-500' :
                                'bg-purple-500'
                              } ${isLast ? 'ring-2 ring-offset-2 ring-current' : ''}`}
                              style={{ height: `${Math.max(height, 5)}%` }}
                            />
                            {/* Tooltip */}
                            <div className="absolute bottom-full mb-2 hidden group-hover:block bg-black text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10">
                              {point.label}
                              <br />
                              {point.date}
                            </div>
                            {/* Date label for key points */}
                            {(index === 0 || index === chartData.length - 1 || index % Math.ceil(chartData.length / 5) === 0) && (
                              <div className="text-xs text-muted-foreground mt-1 rotate-45 origin-left">
                                {point.date.split('/').slice(0, 2).join('/')}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                    {/* Y-axis labels */}
                    <div className="absolute left-0 top-4 bottom-4 flex flex-col justify-between text-xs text-muted-foreground">
                      <span>{formatNumber(maxValue)}</span>
                      <span>{formatNumber((maxValue + minValue) / 2)}</span>
                      <span>{formatNumber(minValue)}</span>
                    </div>
                  </div>
                  
                  {/* Chart legend */}
                  <div className="flex justify-center">
                    <div className="flex items-center gap-2 text-sm">
                      <div className={`w-3 h-3 rounded ${
                        selectedMetric === 'weight' ? 'bg-blue-500' :
                        selectedMetric === 'workouts' ? 'bg-green-500' :
                        selectedMetric === 'calories' ? 'bg-orange-500' :
                        'bg-purple-500'
                      }`} />
                      <span className="capitalize">{selectedMetric}</span>
                      {selectedMetric === 'weight' && <span className="text-muted-foreground">(kg)</span>}
                      {selectedMetric === 'calories' && <span className="text-muted-foreground">(cal)</span>}
                      {selectedMetric === 'duration' && <span className="text-muted-foreground">(min)</span>}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="goals" className="space-y-4">
            <div className="grid gap-4">
              {goalProgress.map((goal) => (
                <Card key={goal.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{goal.title}</CardTitle>
                        <CardDescription>{goal.description}</CardDescription>
                      </div>
                      <Badge variant={goal.progress >= 100 ? 'default' : 'secondary'}>
                        {goal.progress}%
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <Progress value={goal.progress} className="h-2" />
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        Current: {formatNumber(goal.currentValue)}
                        {goal.type === 'weight_loss' && ' kg'}
                        {goal.type === 'calories_burned' && ' cal'}
                      </span>
                      <span className="text-muted-foreground">
                        Target: {formatNumber(goal.targetValue)}
                        {goal.type === 'weight_loss' && ' kg'}
                        {goal.type === 'calories_burned' && ' cal'}
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      Deadline: {formatDate(new Date(goal.deadline))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="breakdown" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Workout Type Distribution */}
              <Card>
                <CardHeader>
                  <CardTitle>Workout Types</CardTitle>
                  <CardDescription>Distribution of workout categories</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {['Strength', 'Cardio', 'Flexibility', 'Sports'].map((type, index) => {
                      const percentage = [40, 35, 15, 10][index];
                      const colors = ['bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500'];
                      return (
                        <div key={type} className="space-y-2">
                          <div className="flex justify-between text-sm">
                            <span>{type}</span>
                            <span>{percentage}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div 
                              className={`h-full ${colors[index]} transition-all duration-500`}
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Weekly Activity */}
              <Card>
                <CardHeader>
                  <CardTitle>Weekly Activity</CardTitle>
                  <CardDescription>Workout frequency by day</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => {
                      const workouts = [2, 1, 2, 0, 1, 1, 0][index];
                      const maxWorkouts = 3;
                      return (
                        <div key={day} className="flex items-center gap-3">
                          <div className="w-8 text-sm font-medium">{day}</div>
                          <div className="flex-1 h-6 bg-muted rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-green-500 to-green-600 transition-all duration-500"
                              style={{ width: `${(workouts / maxWorkouts) * 100}%` }}
                            />
                          </div>
                          <div className="w-8 text-sm text-muted-foreground">{workouts}</div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}