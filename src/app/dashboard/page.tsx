import type { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import DashboardMetrics from '@/components/DashboardMetrics';
import ProgressCharts from '@/components/ProgressCharts';
import GoalTracker from '@/components/GoalTracker';
import { getDashboardMetrics, getRecentWorkouts, getActiveGoals } from '@/lib/data';
import { formatDate, formatDuration, formatNumber, getProgressColor } from '@/lib/utils';
import Link from 'next/link';
import { 
  Activity, 
  Target, 
  TrendingUp, 
  Calendar, 
  Dumbbell, 
  BarChart3, 
  Plus, 
  ArrowRight, 
  Trophy, 
  Clock, 
  Flame,
  Weight,
  CheckCircle
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Dashboard - FitTracker',
  description: 'Your fitness dashboard with metrics, progress tracking, and goal monitoring.',
};

export default function DashboardPage() {
  const metrics = getDashboardMetrics();
  const recentWorkouts = getRecentWorkouts();
  const activeGoals = getActiveGoals();

  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back! Here's your fitness overview for today.
          </p>
        </div>
        <div className="flex gap-2">
          <Button asChild>
            <Link href="/workouts">
              <Plus className="h-4 w-4 mr-2" />
              New Workout
            </Link>
          </Button>
        </div>
      </div>

      {/* Metrics Overview */}
      <DashboardMetrics />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Workouts */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Recent Workouts
                </CardTitle>
                <CardDescription>
                  Your latest training sessions
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/workouts">
                  View All
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              {recentWorkouts.length > 0 ? (
                <div className="space-y-4">
                  {recentWorkouts.slice(0, 5).map((workout) => (
                    <div
                      key={workout.id}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Dumbbell className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-medium">{workout.name}</h4>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {formatDate(workout.date)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              {formatDuration(workout.duration)}
                            </span>
                            <span className="flex items-center gap-1">
                              <Flame className="h-3 w-3" />
                              {formatNumber(workout.caloriesBurned)} cal
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">
                          {workout.exercises.length} exercises
                        </Badge>
                        {workout.completed && (
                          <CheckCircle className="h-4 w-4 text-green-500" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Dumbbell className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-medium mb-2">No workouts yet</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Start your fitness journey by logging your first workout.
                  </p>
                  <Button asChild>
                    <Link href="/workouts">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Workout
                    </Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Active Goals */}
        <div>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5" />
                  Active Goals
                </CardTitle>
                <CardDescription>
                  Track your progress
                </CardDescription>
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/goals">
                  View All
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent>
              {activeGoals.length > 0 ? (
                <div className="space-y-4">
                  {activeGoals.slice(0, 4).map((goal) => {
                    const progress = (goal.currentValue / goal.targetValue) * 100;
                    const progressColor = getProgressColor(progress);
                    
                    return (
                      <div key={goal.id} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-sm">{goal.title}</h4>
                          <Badge variant="outline" className="text-xs">
                            {Math.round(progress)}%
                          </Badge>
                        </div>
                        <Progress 
                          value={Math.min(progress, 100)} 
                          className="h-2"
                        />
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <span>
                            {formatNumber(goal.currentValue)} / {formatNumber(goal.targetValue)}
                            {goal.type === 'weight_loss' || goal.type === 'weight_gain' ? ' lbs' : 
                             goal.type === 'distance' ? ' miles' : 
                             goal.type === 'calories' ? ' cal' : ''}
                          </span>
                          <span>
                            Due {formatDate(goal.targetDate)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-6">
                  <Target className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
                  <h3 className="font-medium mb-2 text-sm">No active goals</h3>
                  <p className="text-xs text-muted-foreground mb-3">
                    Set goals to track your progress.
                  </p>
                  <Button size="sm" asChild>
                    <Link href="/goals">
                      <Plus className="h-3 w-3 mr-1" />
                      Add Goal
                    </Link>
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Progress Charts */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight">Progress Overview</h2>
            <p className="text-muted-foreground">
              Visualize your fitness journey over time
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/progress">
              <BarChart3 className="h-4 w-4 mr-2" />
              Detailed Analytics
            </Link>
          </Button>
        </div>
        <ProgressCharts />
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>
            Common tasks to help you stay on track
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2" asChild>
              <Link href="/workouts">
                <Plus className="h-6 w-6" />
                <span className="font-medium">Log Workout</span>
                <span className="text-xs text-muted-foreground">Record your training</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2" asChild>
              <Link href="/exercises">
                <Dumbbell className="h-6 w-6" />
                <span className="font-medium">Browse Exercises</span>
                <span className="text-xs text-muted-foreground">Find new movements</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2" asChild>
              <Link href="/goals">
                <Target className="h-6 w-6" />
                <span className="font-medium">Set Goals</span>
                <span className="text-xs text-muted-foreground">Define your targets</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-auto p-4 flex flex-col items-center gap-2" asChild>
              <Link href="/progress">
                <TrendingUp className="h-6 w-6" />
                <span className="font-medium">View Progress</span>
                <span className="text-xs text-muted-foreground">Track improvements</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}