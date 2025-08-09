'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { getDashboardMetrics } from '@/lib/data';
import { formatWeight, formatNumber, getProgressColor } from '@/lib/utils';
import {
  Activity,
  Calendar,
  Target,
  TrendingUp,
  Flame,
  Clock,
  Weight,
  Trophy
} from 'lucide-react';

export default function DashboardMetrics() {
  const metrics = getDashboardMetrics();

  const metricCards = [
    {
      title: 'Workouts This Week',
      value: metrics.workoutsThisWeek,
      description: 'Total sessions completed',
      icon: Activity,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Calories Burned',
      value: formatNumber(metrics.totalCaloriesBurned),
      description: 'This week',
      icon: Flame,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      title: 'Current Weight',
      value: formatWeight(metrics.currentWeight),
      description: `${metrics.weightChange >= 0 ? '+' : ''}${formatWeight(metrics.weightChange)} from last week`,
      icon: Weight,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Goal Progress',
      value: `${metrics.goalCompletionRate}%`,
      description: `${metrics.completedGoals}/${metrics.totalGoals} goals completed`,
      icon: Target,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    }
  ];

  const weeklyStats = [
    {
      label: 'Total Workouts',
      value: metrics.weeklyStats.totalWorkouts,
      icon: Calendar
    },
    {
      label: 'Total Duration',
      value: `${Math.round(metrics.weeklyStats.totalDuration / 60)}h`,
      icon: Clock
    },
    {
      label: 'Avg. Duration',
      value: `${metrics.weeklyStats.averageDuration}min`,
      icon: TrendingUp
    },
    {
      label: 'Avg. Calories',
      value: formatNumber(metrics.weeklyStats.averageCalories),
      icon: Flame
    }
  ];

  return (
    <div className="space-y-6">
      {/* Main Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metricCards.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} className="relative overflow-hidden">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {metric.title}
                </CardTitle>
                <div className={`p-2 rounded-lg ${metric.bgColor}`}>
                  <Icon className={`h-4 w-4 ${metric.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{metric.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  {metric.description}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Goal Progress Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-yellow-600" />
            Goal Progress
          </CardTitle>
          <CardDescription>
            Track your fitness goals and achievements
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Overall Progress</span>
            <Badge variant={metrics.goalCompletionRate >= 80 ? 'default' : 'secondary'}>
              {metrics.goalCompletionRate}% Complete
            </Badge>
          </div>
          <Progress 
            value={metrics.goalCompletionRate} 
            className="h-2"
          />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{metrics.completedGoals} completed</span>
            <span>{metrics.totalGoals - metrics.completedGoals} remaining</span>
          </div>
        </CardContent>
      </Card>

      {/* Weekly Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-blue-600" />
            Weekly Statistics
          </CardTitle>
          <CardDescription>
            Your workout performance this week
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {weeklyStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center space-y-2">
                  <div className="flex justify-center">
                    <div className="p-2 rounded-lg bg-gray-50">
                      <Icon className="h-4 w-4 text-gray-600" />
                    </div>
                  </div>
                  <div className="text-lg font-semibold">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Weight Progress */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Weight className="h-5 w-5 text-green-600" />
            Weight Progress
          </CardTitle>
          <CardDescription>
            Track your weight changes over time
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-2xl font-bold">{formatWeight(metrics.currentWeight)}</div>
              <div className="text-sm text-muted-foreground">Current Weight</div>
            </div>
            <div className="text-right">
              <div className={`text-lg font-semibold ${
                metrics.weightChange > 0 ? 'text-red-600' : 
                metrics.weightChange < 0 ? 'text-green-600' : 'text-gray-600'
              }`}>
                {metrics.weightChange >= 0 ? '+' : ''}{formatWeight(metrics.weightChange)}
              </div>
              <div className="text-sm text-muted-foreground">This Week</div>
            </div>
          </div>
          
          {metrics.weightChange !== 0 && (
            <div className="flex items-center gap-2">
              <TrendingUp className={`h-4 w-4 ${
                metrics.weightChange < 0 ? 'text-green-600 rotate-180' : 'text-red-600'
              }`} />
              <span className="text-sm text-muted-foreground">
                {metrics.weightChange < 0 ? 'Weight loss' : 'Weight gain'} from last week
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}