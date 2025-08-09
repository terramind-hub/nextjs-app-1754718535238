'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';
import { SAMPLE_USER_PROFILE, getDashboardMetrics } from '@/lib/data';
import { formatWeight, formatDate, calculateBMI, getBMICategory, isValidEmail, toTitleCase } from '@/lib/utils';
import { 
  User, 
  Settings, 
  Camera, 
  Edit, 
  Save, 
  X, 
  Mail, 
  Phone, 
  Calendar, 
  MapPin, 
  Ruler, 
  Weight, 
  Target, 
  Activity, 
  Bell, 
  Shield, 
  Palette, 
  Moon, 
  Sun, 
  Globe, 
  Download,
  Upload,
  Trash2,
  Check,
  AlertCircle
} from 'lucide-react';

interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  height?: number; // in cm
  weight?: number; // in kg
  activityLevel?: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active';
  fitnessGoals?: string[];
  bio?: string;
  location?: string;
  joinDate: string;
  avatar?: string;
  preferences: {
    units: 'metric' | 'imperial';
    theme: 'light' | 'dark' | 'system';
    language: string;
    notifications: {
      workoutReminders: boolean;
      goalDeadlines: boolean;
      achievements: boolean;
      weeklyReports: boolean;
    };
    privacy: {
      profileVisibility: 'public' | 'friends' | 'private';
      shareWorkouts: boolean;
      shareProgress: boolean;
    };
  };
}

interface ProfileFormData {
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  height: string;
  weight: string;
  activityLevel: string;
  bio: string;
  location: string;
}

interface PreferencesFormData {
  units: string;
  theme: string;
  language: string;
  workoutReminders: boolean;
  goalDeadlines: boolean;
  achievements: boolean;
  weeklyReports: boolean;
  profileVisibility: string;
  shareWorkouts: boolean;
  shareProgress: boolean;
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile>(SAMPLE_USER_PROFILE);
  const [isEditing, setIsEditing] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState<ProfileFormData>({
    name: profile.name,
    email: profile.email,
    phone: profile.phone || '',
    dateOfBirth: profile.dateOfBirth || '',
    gender: profile.gender || '',
    height: profile.height?.toString() || '',
    weight: profile.weight?.toString() || '',
    activityLevel: profile.activityLevel || '',
    bio: profile.bio || '',
    location: profile.location || ''
  });
  const [preferencesData, setPreferencesData] = useState<PreferencesFormData>({
    units: profile.preferences.units,
    theme: profile.preferences.theme,
    language: profile.preferences.language,
    workoutReminders: profile.preferences.notifications.workoutReminders,
    goalDeadlines: profile.preferences.notifications.goalDeadlines,
    achievements: profile.preferences.notifications.achievements,
    weeklyReports: profile.preferences.notifications.weeklyReports,
    profileVisibility: profile.preferences.privacy.profileVisibility,
    shareWorkouts: profile.preferences.privacy.shareWorkouts,
    shareProgress: profile.preferences.privacy.shareProgress
  });

  const metrics = getDashboardMetrics();
  const bmi = profile.height && profile.weight ? calculateBMI(profile.weight, profile.height) : null;
  const bmiCategory = bmi ? getBMICategory(bmi) : null;

  const handleSaveProfile = () => {
    const updatedProfile: UserProfile = {
      ...profile,
      name: formData.name,
      email: formData.email,
      phone: formData.phone || undefined,
      dateOfBirth: formData.dateOfBirth || undefined,
      gender: formData.gender as 'male' | 'female' | 'other' || undefined,
      height: formData.height ? parseFloat(formData.height) : undefined,
      weight: formData.weight ? parseFloat(formData.weight) : undefined,
      activityLevel: formData.activityLevel as UserProfile['activityLevel'] || undefined,
      bio: formData.bio || undefined,
      location: formData.location || undefined
    };

    setProfile(updatedProfile);
    setIsEditing(false);
  };

  const handleSavePreferences = () => {
    const updatedProfile: UserProfile = {
      ...profile,
      preferences: {
        units: preferencesData.units as 'metric' | 'imperial',
        theme: preferencesData.theme as 'light' | 'dark' | 'system',
        language: preferencesData.language,
        notifications: {
          workoutReminders: preferencesData.workoutReminders,
          goalDeadlines: preferencesData.goalDeadlines,
          achievements: preferencesData.achievements,
          weeklyReports: preferencesData.weeklyReports
        },
        privacy: {
          profileVisibility: preferencesData.profileVisibility as 'public' | 'friends' | 'private',
          shareWorkouts: preferencesData.shareWorkouts,
          shareProgress: preferencesData.shareProgress
        }
      }
    };

    setProfile(updatedProfile);
  };

  const handleCancelEdit = () => {
    setFormData({
      name: profile.name,
      email: profile.email,
      phone: profile.phone || '',
      dateOfBirth: profile.dateOfBirth || '',
      gender: profile.gender || '',
      height: profile.height?.toString() || '',
      weight: profile.weight?.toString() || '',
      activityLevel: profile.activityLevel || '',
      bio: profile.bio || '',
      location: profile.location || ''
    });
    setIsEditing(false);
  };

  const getActivityLevelLabel = (level: string) => {
    const labels = {
      sedentary: 'Sedentary (Little to no exercise)',
      lightly_active: 'Lightly Active (Light exercise 1-3 days/week)',
      moderately_active: 'Moderately Active (Moderate exercise 3-5 days/week)',
      very_active: 'Very Active (Hard exercise 6-7 days/week)',
      extremely_active: 'Extremely Active (Very hard exercise, physical job)'
    };
    return labels[level as keyof typeof labels] || toTitleCase(level.replace('_', ' '));
  };

  const getBMIColor = (category: string) => {
    const colors = {
      underweight: 'text-blue-600',
      normal: 'text-green-600',
      overweight: 'text-yellow-600',
      obese: 'text-red-600'
    };
    return colors[category as keyof typeof colors] || 'text-gray-600';
  };

  const getThemeIcon = (theme: string) => {
    switch (theme) {
      case 'light': return Sun;
      case 'dark': return Moon;
      default: return Globe;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Profile</h1>
          <p className="text-muted-foreground">Manage your account and preferences</p>
        </div>
        <Badge variant="secondary" className="flex items-center gap-2">
          <User className="h-4 w-4" />
          Member since {formatDate(profile.joinDate)}
        </Badge>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="profile" className="flex items-center gap-2">
            <User className="h-4 w-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="health" className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            Health
          </TabsTrigger>
          <TabsTrigger value="preferences" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Preferences
          </TabsTrigger>
          <TabsTrigger value="privacy" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Privacy
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Personal Information
                  </CardTitle>
                  <CardDescription>
                    Update your personal details and contact information
                  </CardDescription>
                </div>
                {!isEditing ? (
                  <Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button onClick={handleSaveProfile} size="sm">
                      <Save className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                    <Button onClick={handleCancelEdit} variant="outline" size="sm">
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>
                  </div>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar Section */}
              <div className="flex items-center gap-6">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                    {profile.name.split(' ').map(n => n[0]).join('').toUpperCase()}
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0"
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                </div>
                <div>
                  <h3 className="text-lg font-semibold">{profile.name}</h3>
                  <p className="text-muted-foreground">{profile.email}</p>
                  {profile.location && (
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                      <MapPin className="h-3 w-3" />
                      {profile.location}
                    </p>
                  )}
                </div>
              </div>

              <Separator />

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  {isEditing ? (
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Enter your full name"
                    />
                  ) : (
                    <p className="text-sm py-2">{profile.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  {isEditing ? (
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="Enter your email"
                    />
                  ) : (
                    <p className="text-sm py-2 flex items-center gap-2">
                      <Mail className="h-4 w-4" />
                      {profile.email}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone</Label>
                  {isEditing ? (
                    <Input
                      id="phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="Enter your phone number"
                    />
                  ) : (
                    <p className="text-sm py-2 flex items-center gap-2">
                      <Phone className="h-4 w-4" />
                      {profile.phone || 'Not provided'}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  {isEditing ? (
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={formData.dateOfBirth}
                      onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                    />
                  ) : (
                    <p className="text-sm py-2 flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      {profile.dateOfBirth ? formatDate(profile.dateOfBirth) : 'Not provided'}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">Gender</Label>
                  {isEditing ? (
                    <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  ) : (
                    <p className="text-sm py-2">{profile.gender ? toTitleCase(profile.gender) : 'Not provided'}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  {isEditing ? (
                    <Input
                      id="location"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="Enter your location"
                    />
                  ) : (
                    <p className="text-sm py-2 flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      {profile.location || 'Not provided'}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                {isEditing ? (
                  <Textarea
                    id="bio"
                    value={formData.bio}
                    onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                    placeholder="Tell us about yourself..."
                    rows={3}
                  />
                ) : (
                  <p className="text-sm py-2">{profile.bio || 'No bio provided'}</p>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="health" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="h-5 w-5" />
                Health Metrics
              </CardTitle>
              <CardDescription>
                Track your physical measurements and fitness level
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="height">Height (cm)</Label>
                  {isEditing ? (
                    <Input
                      id="height"
                      type="number"
                      value={formData.height}
                      onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                      placeholder="Enter height in cm"
                    />
                  ) : (
                    <p className="text-sm py-2 flex items-center gap-2">
                      <Ruler className="h-4 w-4" />
                      {profile.height ? `${profile.height} cm` : 'Not provided'}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="weight">Weight (kg)</Label>
                  {isEditing ? (
                    <Input
                      id="weight"
                      type="number"
                      step="0.1"
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                      placeholder="Enter weight in kg"
                    />
                  ) : (
                    <p className="text-sm py-2 flex items-center gap-2">
                      <Weight className="h-4 w-4" />
                      {profile.weight ? formatWeight(profile.weight) : 'Not provided'}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>BMI</Label>
                  <div className="py-2">
                    {bmi ? (
                      <div className="space-y-1">
                        <p className="text-sm font-medium">{bmi.toFixed(1)}</p>
                        <Badge variant="outline" className={getBMIColor(bmiCategory!)}>
                          {toTitleCase(bmiCategory!)}
                        </Badge>
                      </div>
                    ) : (
                      <p className="text-sm text-muted-foreground">Requires height and weight</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="activityLevel">Activity Level</Label>
                {isEditing ? (
                  <Select value={formData.activityLevel} onValueChange={(value) => setFormData({ ...formData, activityLevel: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select activity level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedentary">Sedentary (Little to no exercise)</SelectItem>
                      <SelectItem value="lightly_active">Lightly Active (Light exercise 1-3 days/week)</SelectItem>
                      <SelectItem value="moderately_active">Moderately Active (Moderate exercise 3-5 days/week)</SelectItem>
                      <SelectItem value="very_active">Very Active (Hard exercise 6-7 days/week)</SelectItem>
                      <SelectItem value="extremely_active">Extremely Active (Very hard exercise, physical job)</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <p className="text-sm py-2">{profile.activityLevel ? getActivityLevelLabel(profile.activityLevel) : 'Not provided'}</p>
                )}
              </div>

              {/* Health Summary */}
              {profile.height && profile.weight && (
                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h4 className="font-medium mb-3">Health Summary</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">BMI</p>
                      <p className="font-medium">{bmi?.toFixed(1)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Category</p>
                      <p className={`font-medium ${getBMIColor(bmiCategory!)}`}>{toTitleCase(bmiCategory!)}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Activity</p>
                      <p className="font-medium">{profile.activityLevel ? toTitleCase(profile.activityLevel.replace('_', ' ')) : 'Not set'}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Workouts</p>
                      <p className="font-medium">{metrics.totalWorkouts} total</p>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                App Preferences
              </CardTitle>
              <CardDescription>
                Customize your app experience and notification settings
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="units">Units</Label>
                  <Select value={preferencesData.units} onValueChange={(value) => setPreferencesData({ ...preferencesData, units: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="metric">Metric (kg, cm, km)</SelectItem>
                      <SelectItem value="imperial">Imperial (lbs, ft, miles)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="theme">Theme</Label>
                  <Select value={preferencesData.theme} onValueChange={(value) => setPreferencesData({ ...preferencesData, theme: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="light">
                        <div className="flex items-center gap-2">
                          <Sun className="h-4 w-4" />
                          Light
                        </div>
                      </SelectItem>
                      <SelectItem value="dark">
                        <div className="flex items-center gap-2">
                          <Moon className="h-4 w-4" />
                          Dark
                        </div>
                      </SelectItem>
                      <SelectItem value="system">
                        <div className="flex items-center gap-2">
                          <Globe className="h-4 w-4" />
                          System
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="language">Language</Label>
                  <Select value={preferencesData.language} onValueChange={(value) => setPreferencesData({ ...preferencesData, language: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="es">Español</SelectItem>
                      <SelectItem value="fr">Français</SelectItem>
                      <SelectItem value="de">Deutsch</SelectItem>
                      <SelectItem value="it">Italiano</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium flex items-center gap-2">
                  <Bell className="h-4 w-4" />
                  Notifications
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Workout Reminders</p>
                      <p className="text-xs text-muted-foreground">Get notified about scheduled workouts</p>
                    </div>
                    <Button
                      variant={preferencesData.workoutReminders ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPreferencesData({ ...preferencesData, workoutReminders: !preferencesData.workoutReminders })}
                    >
                      {preferencesData.workoutReminders ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Goal Deadlines</p>
                      <p className="text-xs text-muted-foreground">Reminders for upcoming goal deadlines</p>
                    </div>
                    <Button
                      variant={preferencesData.goalDeadlines ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPreferencesData({ ...preferencesData, goalDeadlines: !preferencesData.goalDeadlines })}
                    >
                      {preferencesData.goalDeadlines ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Achievements</p>
                      <p className="text-xs text-muted-foreground">Celebrate your fitness milestones</p>
                    </div>
                    <Button
                      variant={preferencesData.achievements ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPreferencesData({ ...preferencesData, achievements: !preferencesData.achievements })}
                    >
                      {preferencesData.achievements ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Weekly Reports</p>
                      <p className="text-xs text-muted-foreground">Summary of your weekly progress</p>
                    </div>
                    <Button
                      variant={preferencesData.weeklyReports ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPreferencesData({ ...preferencesData, weeklyReports: !preferencesData.weeklyReports })}
                    >
                      {preferencesData.weeklyReports ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSavePreferences}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Preferences
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="privacy" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Privacy & Security
              </CardTitle>
              <CardDescription>
                Control your privacy settings and data sharing preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-medium">Profile Visibility</h4>
                <Select value={preferencesData.profileVisibility} onValueChange={(value) => setPreferencesData({ ...preferencesData, profileVisibility: value })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="public">Public - Anyone can see your profile</SelectItem>
                    <SelectItem value="friends">Friends Only - Only your friends can see your profile</SelectItem>
                    <SelectItem value="private">Private - Only you can see your profile</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium">Data Sharing</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Share Workouts</p>
                      <p className="text-xs text-muted-foreground">Allow others to see your workout activities</p>
                    </div>
                    <Button
                      variant={preferencesData.shareWorkouts ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPreferencesData({ ...preferencesData, shareWorkouts: !preferencesData.shareWorkouts })}
                    >
                      {preferencesData.shareWorkouts ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                    </Button>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Share Progress</p>
                      <p className="text-xs text-muted-foreground">Allow others to see your fitness progress</p>
                    </div>
                    <Button
                      variant={preferencesData.shareProgress ? "default" : "outline"}
                      size="sm"
                      onClick={() => setPreferencesData({ ...preferencesData, shareProgress: !preferencesData.shareProgress })}
                    >
                      {preferencesData.shareProgress ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h4 className="font-medium text-red-600">Danger Zone</h4>
                <div className="space-y-3">
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50">
                        <Download className="h-4 w-4 mr-2" />
                        Export Data
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Export Your Data</DialogTitle>
                        <DialogDescription>
                          Download a copy of all your fitness data including workouts, progress, and goals.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline">Cancel</Button>
                        <Button>Download Data</Button>
                      </div>
                    </DialogContent>
                  </Dialog>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full justify-start text-red-600 border-red-200 hover:bg-red-50">
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete Account
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle className="text-red-600">Delete Account</DialogTitle>
                        <DialogDescription>
                          This action cannot be undone. This will permanently delete your account and remove all your data from our servers.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="flex items-center gap-2 p-3 bg-red-50 rounded-lg">
                        <AlertCircle className="h-4 w-4 text-red-600" />
                        <p className="text-sm text-red-600">This action is irreversible</p>
                      </div>
                      <div className="flex justify-end gap-2">
                        <Button variant="outline">Cancel</Button>
                        <Button variant="destructive">Delete Account</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={handleSavePreferences}>
                  <Save className="h-4 w-4 mr-2" />
                  Save Privacy Settings
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}