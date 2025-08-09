import { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import DashboardMetrics from '@/components/DashboardMetrics'
import { getDashboardMetrics, getRecentWorkouts, getActiveGoals } from '@/lib/data'
import { formatDate, formatDuration, formatNumber } from '@/lib/utils'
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
  Flame
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'FitTracker - Your Personal Fitness Dashboard',
  description: 'Track your workouts, monitor progress, and achieve your fitness goals with our comprehensive fitness tracking app.',
}

export default function HomePage() {
  const metrics = getDashboardMetrics()
  const recentWorkouts = getRecentWorkouts(3)
  const activeGoals = getActiveGoals().slice(0, 3)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              Transform Your Fitness Journey
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Track workouts, monitor progress, and achieve your fitness goals with our comprehensive fitness tracking platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                <Link href="/dashboard">
                  <Activity className="mr-2 h-5 w-5" />
                  Get Started
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                <Link href="/exercises">
                  <Dumbbell className="mr-2 h-5 w-5" />
                  Browse Exercises
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Stats Section */}
      <section className="py-16 -mt-8 relative z-10">
        <div className="container mx-auto px-4">
          <DashboardMetrics />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              Everything You Need to Stay Fit
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive tools to track, analyze, and improve your fitness journey
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Activity className="h-6 w-6 text-blue-600" />
                </div>
                <CardTitle>Workout Tracking</CardTitle>
                <CardDescription>
                  Log your workouts with detailed exercise tracking, sets, reps, and weights
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/workouts">
                    Start Tracking
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                  <BarChart3 className="h-6 w-6 text-purple-600" />
                </div>
                <CardTitle>Progress Analytics</CardTitle>
                <CardDescription>
                  Visualize your progress with detailed charts and performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/progress">
                    View Progress
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Target className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Goal Setting</CardTitle>
                <CardDescription>
                  Set personalized fitness goals and track your achievements over time
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/goals">
                    Set Goals
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                  <Dumbbell className="h-6 w-6 text-orange-600" />
                </div>
                <CardTitle>Exercise Library</CardTitle>
                <CardDescription>
                  Access hundreds of exercises with detailed instructions and muscle targeting
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/exercises">
                    Browse Library
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
                  <Flame className="h-6 w-6 text-red-600" />
                </div>
                <CardTitle>Calorie Tracking</CardTitle>
                <CardDescription>
                  Monitor calories burned during workouts and track your energy expenditure
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/dashboard">
                    Track Calories
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                  <Trophy className="h-6 w-6 text-indigo-600" />
                </div>
                <CardTitle>Achievement System</CardTitle>
                <CardDescription>
                  Earn badges and celebrate milestones as you progress on your fitness journey
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/profile">
                    View Achievements
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Recent Activity Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Recent Workouts */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="h-5 w-5 text-blue-600" />
                    Recent Workouts
                  </CardTitle>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/workouts">View All</Link>
                  </Button>
                </div>
                <CardDescription>
                  Your latest training sessions
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentWorkouts.length > 0 ? (
                  recentWorkouts.map((workout) => (
                    <div key={workout.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div>
                        <h4 className="font-medium text-gray-900">{workout.name}</h4>
                        <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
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
                      <Badge variant="secondary">
                        {workout.exercises.length} exercises
                      </Badge>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Activity className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No workouts yet</p>
                    <Button asChild className="mt-4">
                      <Link href="/workouts">
                        <Plus className="mr-2 h-4 w-4" />
                        Log Your First Workout
                      </Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Active Goals */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Target className="h-5 w-5 text-green-600" />
                    Active Goals
                  </CardTitle>
                  <Button asChild variant="outline" size="sm">
                    <Link href="/goals">View All</Link>
                  </Button>
                </div>
                <CardDescription>
                  Track your fitness objectives
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {activeGoals.length > 0 ? (
                  activeGoals.map((goal) => (
                    <div key={goal.id} className="p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="font-medium text-gray-900">{goal.title}</h4>
                        <Badge variant={goal.progress >= 100 ? "default" : "secondary"}>
                          {Math.round(goal.progress)}%
                        </Badge>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div 
                          className="bg-green-600 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${Math.min(goal.progress, 100)}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between text-sm text-gray-600">
                        <span>{goal.current} / {goal.target} {goal.unit}</span>
                        <span>Due {formatDate(goal.targetDate)}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <Target className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                    <p>No active goals</p>
                    <Button asChild className="mt-4">
                      <Link href="/goals">
                        <Plus className="mr-2 h-4 w-4" />
                        Set Your First Goal
                      </Link>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Fitness Journey?
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Join thousands of users who have transformed their fitness with our comprehensive tracking platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
              <Link href="/dashboard">
                <TrendingUp className="mr-2 h-5 w-5" />
                View Dashboard
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
              <Link href="/workouts">
                <Plus className="mr-2 h-5 w-5" />
                Log Workout
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}