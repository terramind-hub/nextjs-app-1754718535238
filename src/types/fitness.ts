// Core fitness tracking types and interfaces

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  height?: number; // in cm
  weight?: number; // in kg
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active';
  fitnessGoals: string[];
  preferences: UserPreferences;
  createdAt: string;
  updatedAt: string;
}

export interface UserPreferences {
  units: 'metric' | 'imperial';
  theme: 'light' | 'dark' | 'system';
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
  language: string;
  timezone: string;
}

export interface Exercise {
  id: string;
  name: string;
  description: string;
  category: ExerciseCategory;
  muscleGroups: MuscleGroup[];
  equipment: EquipmentType[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string[];
  tips?: string[];
  videoUrl?: string;
  imageUrl?: string;
  estimatedCaloriesPerMinute?: number;
  isFavorite?: boolean;
  isCustom?: boolean;
  createdBy?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface WorkoutExercise {
  exerciseId: string;
  exercise?: Exercise;
  sets: ExerciseSet[];
  notes?: string;
  restTime?: number; // in seconds
  order: number;
}

export interface ExerciseSet {
  id: string;
  reps?: number;
  weight?: number; // in kg
  duration?: number; // in seconds
  distance?: number; // in meters
  calories?: number;
  restTime?: number; // in seconds
  completed: boolean;
  notes?: string;
}

export interface Workout {
  id: string;
  name: string;
  description?: string;
  category: WorkoutCategory;
  exercises: WorkoutExercise[];
  duration?: number; // in minutes
  totalCalories?: number;
  status: 'planned' | 'in_progress' | 'completed' | 'skipped';
  scheduledDate?: string;
  startedAt?: string;
  completedAt?: string;
  notes?: string;
  tags?: string[];
  isTemplate?: boolean;
  templateId?: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Goal {
  id: string;
  title: string;
  description?: string;
  type: GoalType;
  category: GoalCategory;
  targetValue: number;
  currentValue: number;
  unit: string;
  deadline?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'active' | 'completed' | 'paused' | 'cancelled';
  progress: number; // percentage 0-100
  milestones?: GoalMilestone[];
  reminders?: GoalReminder[];
  userId: string;
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface GoalMilestone {
  id: string;
  title: string;
  targetValue: number;
  completed: boolean;
  completedAt?: string;
  reward?: string;
}

export interface GoalReminder {
  id: string;
  type: 'daily' | 'weekly' | 'monthly' | 'custom';
  time: string; // HH:MM format
  days?: number[]; // 0-6 for Sunday-Saturday
  enabled: boolean;
  message?: string;
}

export interface ProgressEntry {
  id: string;
  date: string;
  type: ProgressType;
  value: number;
  unit: string;
  notes?: string;
  userId: string;
  createdAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: AchievementCategory;
  type: 'milestone' | 'streak' | 'personal_record' | 'challenge';
  requirement: {
    type: string;
    value: number;
    unit?: string;
  };
  unlockedAt?: string;
  progress?: number;
  isUnlocked: boolean;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  points: number;
}

export interface WorkoutTemplate {
  id: string;
  name: string;
  description?: string;
  category: WorkoutCategory;
  exercises: Omit<WorkoutExercise, 'sets'>[];
  estimatedDuration: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  tags: string[];
  isPublic: boolean;
  usageCount: number;
  rating?: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface NutritionEntry {
  id: string;
  date: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  foodItem: string;
  quantity: number;
  unit: string;
  calories: number;
  macros: {
    protein: number; // in grams
    carbs: number; // in grams
    fat: number; // in grams
    fiber?: number; // in grams
    sugar?: number; // in grams
  };
  userId: string;
  createdAt: string;
}

export interface BodyMeasurement {
  id: string;
  date: string;
  weight?: number; // in kg
  bodyFat?: number; // percentage
  muscleMass?: number; // in kg
  measurements: {
    chest?: number; // in cm
    waist?: number; // in cm
    hips?: number; // in cm
    biceps?: number; // in cm
    thighs?: number; // in cm
    neck?: number; // in cm
  };
  userId: string;
  createdAt: string;
}

export interface WorkoutPlan {
  id: string;
  name: string;
  description?: string;
  duration: number; // in weeks
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  goal: string;
  schedule: WorkoutPlanDay[];
  isActive: boolean;
  startDate?: string;
  endDate?: string;
  progress: number; // percentage
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface WorkoutPlanDay {
  dayOfWeek: number; // 0-6 for Sunday-Saturday
  workoutTemplateId: string;
  isRestDay: boolean;
  notes?: string;
}

// Enums and Types
export type ExerciseCategory = 
  | 'strength'
  | 'cardio'
  | 'flexibility'
  | 'balance'
  | 'sports'
  | 'functional'
  | 'rehabilitation'
  | 'warm_up'
  | 'cool_down';

export type MuscleGroup = 
  | 'chest'
  | 'back'
  | 'shoulders'
  | 'biceps'
  | 'triceps'
  | 'forearms'
  | 'abs'
  | 'obliques'
  | 'lower_back'
  | 'glutes'
  | 'quadriceps'
  | 'hamstrings'
  | 'calves'
  | 'full_body'
  | 'core'
  | 'upper_body'
  | 'lower_body';

export type EquipmentType = 
  | 'none'
  | 'dumbbells'
  | 'barbell'
  | 'kettlebell'
  | 'resistance_bands'
  | 'pull_up_bar'
  | 'bench'
  | 'cable_machine'
  | 'smith_machine'
  | 'treadmill'
  | 'stationary_bike'
  | 'elliptical'
  | 'rowing_machine'
  | 'yoga_mat'
  | 'stability_ball'
  | 'medicine_ball'
  | 'foam_roller'
  | 'suspension_trainer'
  | 'battle_ropes'
  | 'plyometric_box';

export type WorkoutCategory = 
  | 'strength_training'
  | 'cardio'
  | 'hiit'
  | 'yoga'
  | 'pilates'
  | 'crossfit'
  | 'bodyweight'
  | 'powerlifting'
  | 'olympic_lifting'
  | 'circuit_training'
  | 'stretching'
  | 'rehabilitation'
  | 'sports_specific'
  | 'custom';

export type GoalType = 
  | 'weight_loss'
  | 'weight_gain'
  | 'muscle_gain'
  | 'strength'
  | 'endurance'
  | 'flexibility'
  | 'body_fat'
  | 'workout_frequency'
  | 'distance'
  | 'time'
  | 'calories'
  | 'custom';

export type GoalCategory = 
  | 'fitness'
  | 'nutrition'
  | 'health'
  | 'performance'
  | 'lifestyle'
  | 'competition';

export type ProgressType = 
  | 'weight'
  | 'body_fat'
  | 'muscle_mass'
  | 'measurements'
  | 'strength'
  | 'endurance'
  | 'flexibility'
  | 'calories_burned'
  | 'workout_count'
  | 'distance'
  | 'duration';

export type AchievementCategory = 
  | 'workout'
  | 'strength'
  | 'cardio'
  | 'consistency'
  | 'milestone'
  | 'social'
  | 'challenge'
  | 'special';

// Dashboard and Analytics Types
export interface DashboardMetrics {
  totalWorkouts: number;
  totalDuration: number; // in minutes
  totalCalories: number;
  currentWeight?: number;
  weightChange?: number; // in kg, positive for gain, negative for loss
  weeklyWorkouts: number;
  weeklyDuration: number;
  weeklyCalories: number;
  activeGoals: number;
  completedGoals: number;
  currentStreak: number; // consecutive workout days
  longestStreak: number;
  averageWorkoutDuration: number;
  favoriteExerciseCategory?: ExerciseCategory;
  nextWorkout?: {
    name: string;
    scheduledDate: string;
  };
}

export interface WorkoutStats {
  totalWorkouts: number;
  totalDuration: number;
  totalCalories: number;
  averageDuration: number;
  averageCalories: number;
  workoutsByCategory: Record<WorkoutCategory, number>;
  workoutsByDay: Record<string, number>;
  mostActiveDay: string;
  currentStreak: number;
  longestStreak: number;
}

export interface ProgressData {
  date: string;
  weight?: number;
  bodyFat?: number;
  muscleMass?: number;
  workouts: number;
  duration: number;
  calories: number;
  measurements?: {
    chest?: number;
    waist?: number;
    hips?: number;
    biceps?: number;
    thighs?: number;
  };
}

export interface ChartDataPoint {
  date: string;
  value: number;
  label?: string;
  color?: string;
}

// Form Types
export interface WorkoutFormData {
  name: string;
  description?: string;
  category: WorkoutCategory;
  exercises: WorkoutExercise[];
  scheduledDate?: string;
  notes?: string;
  tags?: string[];
}

export interface ExerciseFormData {
  name: string;
  description: string;
  category: ExerciseCategory;
  muscleGroups: MuscleGroup[];
  equipment: EquipmentType[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string[];
  tips?: string[];
  estimatedCaloriesPerMinute?: number;
}

export interface GoalFormData {
  title: string;
  description?: string;
  type: GoalType;
  category: GoalCategory;
  targetValue: number;
  unit: string;
  deadline?: string;
  priority: 'low' | 'medium' | 'high';
}

export interface ProfileFormData {
  name: string;
  email: string;
  dateOfBirth?: string;
  gender?: 'male' | 'female' | 'other';
  height?: number;
  weight?: number;
  activityLevel: 'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active' | 'extremely_active';
  fitnessGoals: string[];
}

export interface PreferencesFormData {
  units: 'metric' | 'imperial';
  theme: 'light' | 'dark' | 'system';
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
  language: string;
  timezone: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Filter and Search Types
export interface WorkoutFilters {
  category?: WorkoutCategory;
  status?: 'planned' | 'in_progress' | 'completed' | 'skipped';
  dateRange?: {
    start: string;
    end: string;
  };
  tags?: string[];
  search?: string;
}

export interface ExerciseFilters {
  category?: ExerciseCategory;
  muscleGroups?: MuscleGroup[];
  equipment?: EquipmentType[];
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  favorites?: boolean;
  search?: string;
}

export interface GoalFilters {
  status?: 'active' | 'completed' | 'paused' | 'cancelled';
  type?: GoalType;
  category?: GoalCategory;
  priority?: 'low' | 'medium' | 'high';
  search?: string;
}

// Utility Types
export type SortOrder = 'asc' | 'desc';

export interface SortConfig {
  field: string;
  order: SortOrder;
}

export type DateRange = {
  start: string;
  end: string;
};

export type TimeFrame = 'week' | 'month' | 'quarter' | 'year' | 'all';

// Component Props Types
export interface ComponentProps {
  className?: string;
  children?: React.ReactNode;
}

export interface PageProps {
  params?: Record<string, string>;
  searchParams?: Record<string, string | string[]>;
}

// Error Types
export interface FitnessError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

// Validation Types
export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string[]>;
}

// Export all types for easy importing
export type {
  User,
  UserPreferences,
  Exercise,
  WorkoutExercise,
  ExerciseSet,
  Workout,
  Goal,
  GoalMilestone,
  GoalReminder,
  ProgressEntry,
  Achievement,
  WorkoutTemplate,
  NutritionEntry,
  BodyMeasurement,
  WorkoutPlan,
  WorkoutPlanDay,
  DashboardMetrics,
  WorkoutStats,
  ProgressData,
  ChartDataPoint,
  WorkoutFormData,
  ExerciseFormData,
  GoalFormData,
  ProfileFormData,
  PreferencesFormData,
  ApiResponse,
  PaginatedResponse,
  WorkoutFilters,
  ExerciseFilters,
  GoalFilters,
  SortConfig,
  DateRange,
  ComponentProps,
  PageProps,
  FitnessError,
  ValidationResult
};