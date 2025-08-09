import { generateId } from './utils';

// Exercise categories
export const EXERCISE_CATEGORIES = [
  'Cardio',
  'Strength',
  'Flexibility',
  'Sports',
  'Yoga',
  'Pilates',
  'CrossFit',
  'Swimming',
  'Running',
  'Cycling'
] as const;

// Muscle groups
export const MUSCLE_GROUPS = [
  'Chest',
  'Back',
  'Shoulders',
  'Arms',
  'Legs',
  'Core',
  'Glutes',
  'Calves',
  'Full Body'
] as const;

// Equipment types
export const EQUIPMENT_TYPES = [
  'None',
  'Dumbbells',
  'Barbell',
  'Resistance Bands',
  'Kettlebell',
  'Cable Machine',
  'Treadmill',
  'Stationary Bike',
  'Rowing Machine',
  'Pull-up Bar',
  'Yoga Mat',
  'Medicine Ball',
  'Foam Roller'
] as const;

// Goal types
export const GOAL_TYPES = [
  'Weight Loss',
  'Muscle Gain',
  'Strength',
  'Endurance',
  'Flexibility',
  'General Fitness',
  'Sport Performance'
] as const;

// Sample exercises data
export const SAMPLE_EXERCISES = [
  {
    id: generateId(),
    name: 'Push-ups',
    category: 'Strength',
    muscleGroups: ['Chest', 'Arms', 'Core'],
    equipment: 'None',
    description: 'Classic bodyweight exercise targeting chest, shoulders, and triceps.',
    instructions: [
      'Start in a plank position with hands slightly wider than shoulders',
      'Lower your body until chest nearly touches the floor',
      'Push back up to starting position',
      'Keep your core tight throughout the movement'
    ],
    difficulty: 'Beginner',
    duration: 0,
    calories: 8
  },
  {
    id: generateId(),
    name: 'Squats',
    category: 'Strength',
    muscleGroups: ['Legs', 'Glutes'],
    equipment: 'None',
    description: 'Fundamental lower body exercise for building leg and glute strength.',
    instructions: [
      'Stand with feet shoulder-width apart',
      'Lower your body as if sitting back into a chair',
      'Keep your chest up and knees behind toes',
      'Return to starting position by driving through heels'
    ],
    difficulty: 'Beginner',
    duration: 0,
    calories: 10
  },
  {
    id: generateId(),
    name: 'Running',
    category: 'Cardio',
    muscleGroups: ['Legs', 'Core'],
    equipment: 'None',
    description: 'High-intensity cardiovascular exercise for endurance and calorie burning.',
    instructions: [
      'Start with a light warm-up jog',
      'Maintain a steady pace you can sustain',
      'Keep your posture upright',
      'Land on the balls of your feet'
    ],
    difficulty: 'Intermediate',
    duration: 30,
    calories: 300
  },
  {
    id: generateId(),
    name: 'Plank',
    category: 'Strength',
    muscleGroups: ['Core', 'Shoulders'],
    equipment: 'None',
    description: 'Isometric core exercise for building stability and strength.',
    instructions: [
      'Start in a push-up position',
      'Lower to forearms, keeping elbows under shoulders',
      'Keep your body in a straight line',
      'Hold the position while breathing normally'
    ],
    difficulty: 'Beginner',
    duration: 1,
    calories: 5
  },
  {
    id: generateId(),
    name: 'Deadlifts',
    category: 'Strength',
    muscleGroups: ['Back', 'Legs', 'Glutes'],
    equipment: 'Barbell',
    description: 'Compound exercise targeting posterior chain muscles.',
    instructions: [
      'Stand with feet hip-width apart, bar over mid-foot',
      'Bend at hips and knees to grip the bar',
      'Keep chest up and back straight',
      'Drive through heels to lift the bar'
    ],
    difficulty: 'Advanced',
    duration: 0,
    calories: 15
  },
  {
    id: generateId(),
    name: 'Yoga Flow',
    category: 'Yoga',
    muscleGroups: ['Full Body'],
    equipment: 'Yoga Mat',
    description: 'Dynamic sequence of yoga poses for flexibility and mindfulness.',
    instructions: [
      'Begin in mountain pose',
      'Flow through sun salutation sequence',
      'Hold each pose for 5-8 breaths',
      'Focus on smooth transitions'
    ],
    difficulty: 'Intermediate',
    duration: 45,
    calories: 180
  }
];

// Sample workouts data
export const SAMPLE_WORKOUTS = [
  {
    id: generateId(),
    name: 'Morning Cardio',
    date: new Date('2024-01-15'),
    duration: 30,
    exercises: [
      {
        exerciseId: SAMPLE_EXERCISES[2].id, // Running
        sets: 1,
        reps: 0,
        weight: 0,
        duration: 30,
        distance: 5,
        calories: 300
      }
    ],
    totalCalories: 300,
    notes: 'Great morning run, felt energized!'
  },
  {
    id: generateId(),
    name: 'Upper Body Strength',
    date: new Date('2024-01-14'),
    duration: 45,
    exercises: [
      {
        exerciseId: SAMPLE_EXERCISES[0].id, // Push-ups
        sets: 3,
        reps: 15,
        weight: 0,
        duration: 0,
        distance: 0,
        calories: 24
      },
      {
        exerciseId: SAMPLE_EXERCISES[3].id, // Plank
        sets: 3,
        reps: 0,
        weight: 0,
        duration: 1,
        distance: 0,
        calories: 15
      }
    ],
    totalCalories: 39,
    notes: 'Focused on form and control'
  },
  {
    id: generateId(),
    name: 'Full Body Workout',
    date: new Date('2024-01-13'),
    duration: 60,
    exercises: [
      {
        exerciseId: SAMPLE_EXERCISES[1].id, // Squats
        sets: 4,
        reps: 20,
        weight: 0,
        duration: 0,
        distance: 0,
        calories: 40
      },
      {
        exerciseId: SAMPLE_EXERCISES[4].id, // Deadlifts
        sets: 3,
        reps: 8,
        weight: 135,
        duration: 0,
        distance: 0,
        calories: 45
      }
    ],
    totalCalories: 85,
    notes: 'Increased weight on deadlifts'
  }
];

// Sample goals data
export const SAMPLE_GOALS = [
  {
    id: generateId(),
    title: 'Lose 10 pounds',
    description: 'Reach target weight of 150 lbs by summer',
    type: 'Weight Loss',
    targetValue: 150,
    currentValue: 160,
    unit: 'lbs',
    deadline: new Date('2024-06-01'),
    isCompleted: false,
    createdAt: new Date('2024-01-01')
  },
  {
    id: generateId(),
    title: 'Run 5K under 25 minutes',
    description: 'Improve running endurance and speed',
    type: 'Endurance',
    targetValue: 25,
    currentValue: 28,
    unit: 'minutes',
    deadline: new Date('2024-04-01'),
    isCompleted: false,
    createdAt: new Date('2024-01-01')
  },
  {
    id: generateId(),
    title: 'Workout 4 times per week',
    description: 'Maintain consistent exercise routine',
    type: 'General Fitness',
    targetValue: 4,
    currentValue: 3,
    unit: 'workouts/week',
    deadline: new Date('2024-12-31'),
    isCompleted: false,
    createdAt: new Date('2024-01-01')
  }
];

// Sample user profile data
export const SAMPLE_USER_PROFILE = {
  id: generateId(),
  name: 'John Doe',
  email: 'john.doe@example.com',
  age: 28,
  height: 70, // inches
  weight: 160, // pounds
  activityLevel: 'Moderately Active',
  fitnessGoals: ['Weight Loss', 'Muscle Gain'],
  joinDate: new Date('2024-01-01'),
  preferences: {
    units: 'imperial', // imperial or metric
    notifications: true,
    privacy: 'public'
  }
};

// Sample progress data for charts
export const SAMPLE_PROGRESS_DATA = {
  weight: [
    { date: '2024-01-01', value: 165 },
    { date: '2024-01-08', value: 163 },
    { date: '2024-01-15', value: 161 },
    { date: '2024-01-22', value: 160 },
    { date: '2024-01-29', value: 159 }
  ],
  workouts: [
    { date: '2024-01-01', value: 2 },
    { date: '2024-01-08', value: 3 },
    { date: '2024-01-15', value: 4 },
    { date: '2024-01-22', value: 3 },
    { date: '2024-01-29', value: 4 }
  ],
  calories: [
    { date: '2024-01-01', value: 250 },
    { date: '2024-01-08', value: 320 },
    { date: '2024-01-15', value: 280 },
    { date: '2024-01-22', value: 350 },
    { date: '2024-01-29', value: 300 }
  ]
};

// Dashboard metrics
export const getDashboardMetrics = () => {
  const thisWeekWorkouts = SAMPLE_WORKOUTS.filter(workout => {
    const workoutDate = new Date(workout.date);
    const now = new Date();
    const weekStart = new Date(now.setDate(now.getDate() - now.getDay()));
    return workoutDate >= weekStart;
  }).length;

  const totalCaloriesBurned = SAMPLE_WORKOUTS.reduce((total, workout) => total + workout.totalCalories, 0);
  
  const currentWeight = SAMPLE_PROGRESS_DATA.weight[SAMPLE_PROGRESS_DATA.weight.length - 1]?.value || 0;
  const previousWeight = SAMPLE_PROGRESS_DATA.weight[SAMPLE_PROGRESS_DATA.weight.length - 2]?.value || 0;
  const weightChange = previousWeight - currentWeight;

  const completedGoals = SAMPLE_GOALS.filter(goal => goal.isCompleted).length;
  const totalGoals = SAMPLE_GOALS.length;

  return {
    workoutsThisWeek: thisWeekWorkouts,
    totalCaloriesBurned,
    currentWeight,
    weightChange,
    goalsCompleted: completedGoals,
    totalGoals,
    workoutStreak: 5, // Mock data
    averageWorkoutDuration: Math.round(SAMPLE_WORKOUTS.reduce((total, workout) => total + workout.duration, 0) / SAMPLE_WORKOUTS.length)
  };
};

// Helper functions for data manipulation
export const getExercisesByCategory = (category: string) => {
  return SAMPLE_EXERCISES.filter(exercise => exercise.category === category);
};

export const getExercisesByMuscleGroup = (muscleGroup: string) => {
  return SAMPLE_EXERCISES.filter(exercise => exercise.muscleGroups.includes(muscleGroup));
};

export const getWorkoutsByDateRange = (startDate: Date, endDate: Date) => {
  return SAMPLE_WORKOUTS.filter(workout => {
    const workoutDate = new Date(workout.date);
    return workoutDate >= startDate && workoutDate <= endDate;
  });
};

export const getActiveGoals = () => {
  return SAMPLE_GOALS.filter(goal => !goal.isCompleted);
};

export const getCompletedGoals = () => {
  return SAMPLE_GOALS.filter(goal => goal.isCompleted);
};

export const getRecentWorkouts = (limit: number = 5) => {
  return SAMPLE_WORKOUTS
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
};

export const getWorkoutStats = () => {
  const totalWorkouts = SAMPLE_WORKOUTS.length;
  const totalDuration = SAMPLE_WORKOUTS.reduce((total, workout) => total + workout.duration, 0);
  const totalCalories = SAMPLE_WORKOUTS.reduce((total, workout) => total + workout.totalCalories, 0);
  const averageDuration = totalWorkouts > 0 ? Math.round(totalDuration / totalWorkouts) : 0;
  const averageCalories = totalWorkouts > 0 ? Math.round(totalCalories / totalWorkouts) : 0;

  return {
    totalWorkouts,
    totalDuration,
    totalCalories,
    averageDuration,
    averageCalories
  };
};