'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ProgressCharts from '@/components/ProgressCharts';
import { SAMPLE_PROGRESS_DATA, SAMPLE_WORKOUTS, SAMPLE_GOALS, getDashboardMetrics } from '@/lib/data';
import { formatWeight, formatNumber, formatDate, getProgressColor, getCurrentWeek, getCurrentMonth } from '@/lib/utils';
import { TrendingUp, TrendingDown, Calendar, Target, Activity, Weight, Flame, Clock, BarChart3, Trophy, CheckCircle, ArrowUp, ArrowDown, Minus, Download, Share2, Filter } from 'lucide-react';

interface ProgressPageProps {}

interface ProgressSummary {
  totalWorkouts: number;
  totalDuration: number;
  totalCalories: number;
  weightChange: number;
  goalsCompleted: number;
  currentStreak: number;
}

interface WeightEntry {
  date: string;
  weight: number;
  change?: number;
}

interface WorkoutSummary {
  date: string;
  workouts: number;
  duration: number;
  calories: number;
}

export default function ProgressPage() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | '3months' | 'year'>('month');
  const [selectedMetric, setSelectedMetric] = useState<'weight' | 'workouts' | 'calories' | 'goals'>('weight');

  // Generate progress data based on time range
  const progressData = useMemo(() => {
    const now = new Date();
    let startDate: Date;
    let days: number;

    switch (timeRange) {
      case 'week':
        startDate = getCurrentWeek().start;
        days = 7;
        break;
      case 'month':
        startDate = getCurrentMonth().start;
        days = 30;
        break;
      case '3months':
        startDate = new Date(now.getFullYear(), now.getMonth() - 3, now.getDate());
        days = 90;
        break;
      case 'year':
        startDate = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
        days = 365;
        break;
      default:
        startDate = getCurrentMonth().start;
        days = 30;
    }

    // Generate weight progress
    const weightProgress: WeightEntry[] = [];
    const baseWeight = 75; // kg
    for (let i = 0; i < days; i += Math.ceil(days / 20)) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const variation = (Math.random() - 0.5) * 2; // ±1kg variation
      const weight = baseWeight - (i / days) * 3 + variation; // Gradual weight loss trend
      const previousWeight = i > 0 ? weightProgress[weightProgress.length - 1]?.weight : weight;
      const change = weight - previousWeight;
      
      weightProgress.push({
        date: formatDate(date),
        weight: Math.round(weight * 10) / 10,
        change: Math.round(change * 10) / 10
      });
    }

    // Generate workout summary
    const workoutSummary: WorkoutSummary[] = [];
    for (let i = 0; i < days; i += Math.ceil(days / 20)) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const workouts = Math.floor(Math.random() * 3) + 1; // 1-3 workouts
      const duration = workouts * (30 + Math.random() * 60); // 30-90 min per workout
      const calories = duration * (8 + Math.random() * 4); // 8-12 calories per minute
      
      workoutSummary.push({
        date: formatDate(date),
        workouts,
        duration: Math.round(duration),
        calories: Math.round(calories)
      });
    }

    return { weightProgress, workoutSummary };
  }, [timeRange]);

  // Calculate summary statistics
  const summary: ProgressSummary = useMemo(() => {
    const { workoutSummary, weightProgress } = progressData;
    
    const totalWorkouts = workoutSummary.reduce((sum, day) => sum + day.workouts, 0);
    const totalDuration = workoutSummary.reduce((sum, day) => sum + day.duration, 0);
    const totalCalories = workoutSummary.reduce((sum, day) => sum + day.calories, 0);
    
    const weightChange = weightProgress.length > 1 
      ? weightProgress[weightProgress.length - 1].weight - weightProgress[0].weight
      : 0;
    
    const goalsCompleted = SAMPLE_GOALS.filter(goal => goal.status === 'completed').length;
    const currentStreak = 7; // Mock streak data
    
    return {
      totalWorkouts,
      totalDuration,
      totalCalories,
      weightChange,
      goalsCompleted,
      currentStreak
    };
  }, [progressData]);

  const metrics = getDashboardMetrics();

  const summaryCards = [
    {
      title: 'Total Workouts',
      value: summary.totalWorkouts,
      unit: 'sessions',
      icon: Activity,
      color: 'blue',
      change: '+12%'
    },
    {
      title: 'Total Duration',
      value: Math.round(summary.totalDuration / 60),
      unit: 'hours',
      icon: Clock,
      color: 'green',
      change: '+8%'
    },
    {
      title: 'Calories Burned',
      value: summary.totalCalories,
      unit: 'kcal',
      icon: Flame,
      color: 'orange',
      change: '+15%'
    },
    {
      title: 'Weight Change',
      value: Math.abs(summary.weightChange),
      unit: 'kg',
      icon: Weight,
      color: summary.weightChange < 0 ? 'green' : 'red',
      change: summary.weightChange < 0 ? 'Lost' : 'Gained'
    },
    {
      title: 'Goals Completed',
      value: summary.goalsCompleted,
      unit: 'goals',
      icon: Trophy,
      color: 'purple',
      change: '+3 this month'
    },
    {
      title: 'Current Streak',
      value: summary.currentStreak,
      unit: 'days',
      icon: CheckCircle,
      color: 'emerald',
      change: 'Personal best!'
    }
  ];

  const getChangeIcon = (change: string) => {
    if (change.includes('+')) return ArrowUp;
    if (change.includes('-')) return ArrowDown;
    return Minus;
  };

  const getChangeColor = (change: string) => {
    if (change.includes('+')) return 'text-green-600';
    if (change.includes('-')) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Progress Tracking</h1>
          <p className="text-muted-foreground">
            Monitor your fitness journey and track improvements over time
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2">
          <Select value={timeRange} onValueChange={(value: any) => setTimeRange(value)}>
            <SelectTrigger className="w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
              <SelectItem value="3months">3 Months</SelectItem>
              <SelectItem value="year">This Year</SelectItem>
            </SelectContent>
          </Select>
          
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {summaryCards.map((card, index) => {
          const Icon = card.icon;
          const ChangeIcon = getChangeIcon(card.change);
          
          return (
            <Card key={index} className="relative overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {card.title}
                </CardTitle>
                <Icon className={`h-4 w-4 text-${card.color}-600`} />
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline justify-between">
                  <div>
                    <div className="text-2xl font-bold">
                      {formatNumber(card.value)}
                      <span className="text-sm font-normal text-muted-foreground ml-1">
                        {card.unit}
                      </span>
                    </div>
                    <div className={`flex items-center text-xs ${getChangeColor(card.change)} mt-1`}>
                      <ChangeIcon className="h-3 w-3 mr-1" />
                      {card.change}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Progress Charts */}
      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <CardTitle>Progress Charts</CardTitle>
              <CardDescription>
                Visualize your fitness progress over time
              </CardDescription>
            </div>
            
            <Select value={selectedMetric} onValueChange={(value: any) => setSelectedMetric(value)}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="weight">Weight</SelectItem>
                <SelectItem value="workouts">Workouts</SelectItem>
                <SelectItem value="calories">Calories</SelectItem>
                <SelectItem value="goals">Goals</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <ProgressCharts />
        </CardContent>
      </Card>

      {/* Detailed Progress Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weight Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Weight className="h-5 w-5" />
              Weight Progress
            </CardTitle>
            <CardDescription>
              Track your weight changes over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {progressData.weightProgress.slice(-10).map((entry, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                  <div>
                    <div className="font-medium">{entry.date}</div>
                    <div className="text-sm text-muted-foreground">
                      {formatWeight(entry.weight)}
                    </div>
                  </div>
                  <div className="text-right">
                    {entry.change !== undefined && (
                      <Badge 
                        variant={entry.change < 0 ? 'default' : 'secondary'}
                        className={entry.change < 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}
                      >
                        {entry.change > 0 ? '+' : ''}{entry.change} kg
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Workout Summary */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Workout Summary
            </CardTitle>
            <CardDescription>
              Overview of your workout activity
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {progressData.workoutSummary.slice(-10).map((entry, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg border">
                  <div>
                    <div className="font-medium">{entry.date}</div>
                    <div className="text-sm text-muted-foreground">
                      {entry.workouts} workout{entry.workouts !== 1 ? 's' : ''}
                    </div>
                  </div>
                  <div className="text-right space-y-1">
                    <div className="text-sm font-medium">
                      {Math.round(entry.duration)} min
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {formatNumber(entry.calories)} kcal
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Goals Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="h-5 w-5" />
            Goals Progress
          </CardTitle>
          <CardDescription>
            Track your progress towards fitness goals
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SAMPLE_GOALS.slice(0, 6).map((goal, index) => {
              const progress = (goal.currentValue / goal.targetValue) * 100;
              const progressColor = getProgressColor(progress);
              
              return (
                <div key={index} className="p-4 rounded-lg border space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">{goal.title}</div>
                    <Badge variant={goal.status === 'completed' ? 'default' : 'secondary'}>
                      {goal.status}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{Math.round(progress)}%</span>
                    </div>
                    <Progress value={progress} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{formatNumber(goal.currentValue)} {goal.unit}</span>
                      <span>{formatNumber(goal.targetValue)} {goal.unit}</span>
                    </div>
                  </div>
                  
                  <div className="text-xs text-muted-foreground">
                    Target: {formatDate(new Date(goal.targetDate))}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Personal Records */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Personal Records
          </CardTitle>
          <CardDescription>
            Your best achievements and milestones
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg border text-center">
              <div className="text-2xl font-bold text-blue-600">45</div>
              <div className="text-sm font-medium">Longest Streak</div>
              <div className="text-xs text-muted-foreground">days</div>
            </div>
            <div className="p-4 rounded-lg border text-center">
              <div className="text-2xl font-bold text-green-600">120</div>
              <div className="text-sm font-medium">Max Workout</div>
              <div className="text-xs text-muted-foreground">minutes</div>
            </div>
            <div className="p-4 rounded-lg border text-center">
              <div className="text-2xl font-bold text-orange-600">850</div>
              <div className="text-sm font-medium">Max Calories</div>
              <div className="text-xs text-muted-foreground">in one session</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}