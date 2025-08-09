'use client';

import { useState, useMemo } from 'react';
import type { Metadata } from 'next';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import ExerciseLibrary from '@/components/ExerciseLibrary';
import { EXERCISE_CATEGORIES, MUSCLE_GROUPS, EQUIPMENT_TYPES, SAMPLE_EXERCISES, getExercisesByCategory, getExercisesByMuscleGroup } from '@/lib/data';
import { cn, toTitleCase, generateId } from '@/lib/utils';
import { 
  Search, 
  Filter, 
  Plus, 
  Dumbbell, 
  Target, 
  Clock, 
  BarChart3, 
  Heart, 
  Zap, 
  Activity,
  Flame,
  Weight,
  RotateCcw,
  BookOpen,
  Grid3X3,
  List,
  Star,
  Play,
  Edit,
  Trash2
} from 'lucide-react';

interface Exercise {
  id: string;
  name: string;
  category: string;
  muscleGroups: string[];
  equipment: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string[];
  tips?: string[];
  sets?: number;
  reps?: string;
  duration?: number;
  calories?: number;
  image?: string;
  isFavorite?: boolean;
}

interface ExerciseFormData {
  name: string;
  category: string;
  muscleGroups: string[];
  equipment: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  instructions: string;
  tips: string;
  sets: number;
  reps: string;
  duration: number;
  calories: number;
}

export default function ExercisesPage() {
  const [exercises, setExercises] = useState<Exercise[]>(SAMPLE_EXERCISES);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState<string>('all');
  const [selectedEquipment, setSelectedEquipment] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);
  const [formData, setFormData] = useState<ExerciseFormData>({
    name: '',
    category: '',
    muscleGroups: [],
    equipment: '',
    difficulty: 'beginner',
    instructions: '',
    tips: '',
    sets: 3,
    reps: '10-12',
    duration: 30,
    calories: 100
  });

  // Filter exercises based on search and filters
  const filteredExercises = useMemo(() => {
    return exercises.filter(exercise => {
      const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           exercise.muscleGroups.some(mg => mg.toLowerCase().includes(searchTerm.toLowerCase()));
      const matchesCategory = selectedCategory === 'all' || exercise.category === selectedCategory;
      const matchesMuscleGroup = selectedMuscleGroup === 'all' || 
                                exercise.muscleGroups.includes(selectedMuscleGroup);
      const matchesEquipment = selectedEquipment === 'all' || exercise.equipment === selectedEquipment;
      const matchesDifficulty = selectedDifficulty === 'all' || exercise.difficulty === selectedDifficulty;
      const matchesFavorites = !showFavoritesOnly || exercise.isFavorite;

      return matchesSearch && matchesCategory && matchesMuscleGroup && 
             matchesEquipment && matchesDifficulty && matchesFavorites;
    });
  }, [exercises, searchTerm, selectedCategory, selectedMuscleGroup, selectedEquipment, selectedDifficulty, showFavoritesOnly]);

  // Group exercises by category for better organization
  const exercisesByCategory = useMemo(() => {
    const grouped: Record<string, Exercise[]> = {};
    filteredExercises.forEach(exercise => {
      if (!grouped[exercise.category]) {
        grouped[exercise.category] = [];
      }
      grouped[exercise.category].push(exercise);
    });
    return grouped;
  }, [filteredExercises]);

  const handleCreateExercise = () => {
    const newExercise: Exercise = {
      id: generateId(),
      name: formData.name,
      category: formData.category,
      muscleGroups: formData.muscleGroups,
      equipment: formData.equipment,
      difficulty: formData.difficulty,
      instructions: formData.instructions.split('\n').filter(line => line.trim()),
      tips: formData.tips ? formData.tips.split('\n').filter(line => line.trim()) : [],
      sets: formData.sets,
      reps: formData.reps,
      duration: formData.duration,
      calories: formData.calories,
      isFavorite: false
    };

    setExercises(prev => [...prev, newExercise]);
    resetForm();
    setIsCreateDialogOpen(false);
  };

  const handleEditExercise = (exercise: Exercise) => {
    setEditingExercise(exercise);
    setFormData({
      name: exercise.name,
      category: exercise.category,
      muscleGroups: exercise.muscleGroups,
      equipment: exercise.equipment,
      difficulty: exercise.difficulty,
      instructions: exercise.instructions.join('\n'),
      tips: exercise.tips?.join('\n') || '',
      sets: exercise.sets || 3,
      reps: exercise.reps || '10-12',
      duration: exercise.duration || 30,
      calories: exercise.calories || 100
    });
  };

  const handleUpdateExercise = () => {
    if (!editingExercise) return;

    const updatedExercise: Exercise = {
      ...editingExercise,
      name: formData.name,
      category: formData.category,
      muscleGroups: formData.muscleGroups,
      equipment: formData.equipment,
      difficulty: formData.difficulty,
      instructions: formData.instructions.split('\n').filter(line => line.trim()),
      tips: formData.tips ? formData.tips.split('\n').filter(line => line.trim()) : [],
      sets: formData.sets,
      reps: formData.reps,
      duration: formData.duration,
      calories: formData.calories
    };

    setExercises(prev => prev.map(ex => ex.id === editingExercise.id ? updatedExercise : ex));
    resetForm();
    setEditingExercise(null);
  };

  const handleDeleteExercise = (exerciseId: string) => {
    setExercises(prev => prev.filter(ex => ex.id !== exerciseId));
  };

  const toggleFavorite = (exerciseId: string) => {
    setExercises(prev => prev.map(ex => 
      ex.id === exerciseId ? { ...ex, isFavorite: !ex.isFavorite } : ex
    ));
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      muscleGroups: [],
      equipment: '',
      difficulty: 'beginner',
      instructions: '',
      tips: '',
      sets: 3,
      reps: '10-12',
      duration: 30,
      calories: 100
    });
    setEditingExercise(null);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'strength': return Dumbbell;
      case 'cardio': return Heart;
      case 'flexibility': return RotateCcw;
      case 'sports': return Target;
      case 'functional': return Activity;
      default: return Dumbbell;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 text-green-800 border-green-200';
      case 'intermediate': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'advanced': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      strength: 'bg-blue-100 text-blue-800 border-blue-200',
      cardio: 'bg-red-100 text-red-800 border-red-200',
      flexibility: 'bg-green-100 text-green-800 border-green-200',
      sports: 'bg-purple-100 text-purple-800 border-purple-200',
      functional: 'bg-orange-100 text-orange-800 border-orange-200'
    };
    return colors[category] || 'bg-gray-100 text-gray-800 border-gray-200';
  };

  const addMuscleGroup = (muscleGroup: string) => {
    if (!formData.muscleGroups.includes(muscleGroup)) {
      setFormData(prev => ({
        ...prev,
        muscleGroups: [...prev.muscleGroups, muscleGroup]
      }));
    }
  };

  const removeMuscleGroup = (muscleGroup: string) => {
    setFormData(prev => ({
      ...prev,
      muscleGroups: prev.muscleGroups.filter(mg => mg !== muscleGroup)
    }));
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Exercise Library</h1>
          <p className="text-gray-600 mt-1">
            Discover and manage your exercise collection
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant={showFavoritesOnly ? "default" : "outline"}
            size="sm"
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
          >
            <Star className="h-4 w-4 mr-2" />
            Favorites
          </Button>
          <div className="flex items-center border rounded-lg">
            <Button
              variant={viewMode === 'grid' ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode('grid')}
              className="rounded-r-none"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode('list')}
              className="rounded-l-none"
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Exercise
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Create New Exercise</DialogTitle>
                <DialogDescription>
                  Add a new exercise to your library with detailed instructions and specifications.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Exercise Name</Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="e.g., Push-ups"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {EXERCISE_CATEGORIES.map(category => (
                          <SelectItem key={category} value={category}>
                            {toTitleCase(category)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Muscle Groups</Label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {formData.muscleGroups.map(mg => (
                      <Badge
                        key={mg}
                        variant="secondary"
                        className="cursor-pointer"
                        onClick={() => removeMuscleGroup(mg)}
                      >
                        {toTitleCase(mg)} ×
                      </Badge>
                    ))}
                  </div>
                  <Select onValueChange={addMuscleGroup}>
                    <SelectTrigger>
                      <SelectValue placeholder="Add muscle group" />
                    </SelectTrigger>
                    <SelectContent>
                      {MUSCLE_GROUPS.filter(mg => !formData.muscleGroups.includes(mg)).map(mg => (
                        <SelectItem key={mg} value={mg}>
                          {toTitleCase(mg)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="equipment">Equipment</Label>
                    <Select
                      value={formData.equipment}
                      onValueChange={(value) => setFormData(prev => ({ ...prev, equipment: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select equipment" />
                      </SelectTrigger>
                      <SelectContent>
                        {EQUIPMENT_TYPES.map(equipment => (
                          <SelectItem key={equipment} value={equipment}>
                            {toTitleCase(equipment)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="difficulty">Difficulty</Label>
                    <Select
                      value={formData.difficulty}
                      onValueChange={(value: 'beginner' | 'intermediate' | 'advanced') => 
                        setFormData(prev => ({ ...prev, difficulty: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="sets">Sets</Label>
                    <Input
                      id="sets"
                      type="number"
                      value={formData.sets}
                      onChange={(e) => setFormData(prev => ({ ...prev, sets: parseInt(e.target.value) || 0 }))}
                      min="1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reps">Reps</Label>
                    <Input
                      id="reps"
                      value={formData.reps}
                      onChange={(e) => setFormData(prev => ({ ...prev, reps: e.target.value }))}
                      placeholder="e.g., 10-12"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration (min)</Label>
                    <Input
                      id="duration"
                      type="number"
                      value={formData.duration}
                      onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) || 0 }))}
                      min="1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="calories">Calories</Label>
                    <Input
                      id="calories"
                      type="number"
                      value={formData.calories}
                      onChange={(e) => setFormData(prev => ({ ...prev, calories: parseInt(e.target.value) || 0 }))}
                      min="1"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="instructions">Instructions</Label>
                  <Textarea
                    id="instructions"
                    value={formData.instructions}
                    onChange={(e) => setFormData(prev => ({ ...prev, instructions: e.target.value }))}
                    placeholder="Enter each instruction on a new line..."
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="tips">Tips (Optional)</Label>
                  <Textarea
                    id="tips"
                    value={formData.tips}
                    onChange={(e) => setFormData(prev => ({ ...prev, tips: e.target.value }))}
                    placeholder="Enter each tip on a new line..."
                    rows={3}
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateExercise} disabled={!formData.name || !formData.category}>
                    Create Exercise
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Exercises</p>
                <p className="text-2xl font-bold text-gray-900">{exercises.length}</p>
              </div>
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Categories</p>
                <p className="text-2xl font-bold text-gray-900">{EXERCISE_CATEGORIES.length}</p>
              </div>
              <Grid3X3 className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Favorites</p>
                <p className="text-2xl font-bold text-gray-900">
                  {exercises.filter(ex => ex.isFavorite).length}
                </p>
              </div>
              <Star className="h-8 w-8 text-yellow-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Filtered</p>
                <p className="text-2xl font-bold text-gray-900">{filteredExercises.length}</p>
              </div>
              <Filter className="h-8 w-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search exercises by name or muscle group..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {EXERCISE_CATEGORIES.map(category => (
                    <SelectItem key={category} value={category}>
                      {toTitleCase(category)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedMuscleGroup} onValueChange={setSelectedMuscleGroup}>
                <SelectTrigger>
                  <SelectValue placeholder="All Muscle Groups" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Muscle Groups</SelectItem>
                  {MUSCLE_GROUPS.map(mg => (
                    <SelectItem key={mg} value={mg}>
                      {toTitleCase(mg)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedEquipment} onValueChange={setSelectedEquipment}>
                <SelectTrigger>
                  <SelectValue placeholder="All Equipment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Equipment</SelectItem>
                  {EQUIPMENT_TYPES.map(equipment => (
                    <SelectItem key={equipment} value={equipment}>
                      {toTitleCase(equipment)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={selectedDifficulty} onValueChange={setSelectedDifficulty}>
                <SelectTrigger>
                  <SelectValue placeholder="All Difficulties" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Difficulties</SelectItem>
                  <SelectItem value="beginner">Beginner</SelectItem>
                  <SelectItem value="intermediate">Intermediate</SelectItem>
                  <SelectItem value="advanced">Advanced</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Exercise List */}
      {viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredExercises.map(exercise => {
            const Icon = getCategoryIcon(exercise.category);
            return (
              <Card key={exercise.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2">
                      <Icon className="h-5 w-5 text-blue-600" />
                      <CardTitle className="text-lg">{exercise.name}</CardTitle>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleFavorite(exercise.id)}
                      className="p-1"
                    >
                      <Star 
                        className={cn(
                          "h-4 w-4",
                          exercise.isFavorite ? "fill-yellow-400 text-yellow-400" : "text-gray-400"
                        )} 
                      />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className={getCategoryColor(exercise.category)}>
                      {toTitleCase(exercise.category)}
                    </Badge>
                    <Badge className={getDifficultyColor(exercise.difficulty)}>
                      {toTitleCase(exercise.difficulty)}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex flex-wrap gap-1">
                    {exercise.muscleGroups.map(mg => (
                      <Badge key={mg} variant="outline" className="text-xs">
                        {toTitleCase(mg)}
                      </Badge>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <Target className="h-4 w-4 text-gray-500" />
                      <span>{exercise.sets} sets</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <RotateCcw className="h-4 w-4 text-gray-500" />
                      <span>{exercise.reps} reps</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-gray-500" />
                      <span>{exercise.duration}min</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Flame className="h-4 w-4 text-gray-500" />
                      <span>{exercise.calories} cal</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      <Play className="h-4 w-4 mr-2" />
                      Start
                    </Button>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <BookOpen className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            <Icon className="h-5 w-5" />
                            {exercise.name}
                          </DialogTitle>
                          <div className="flex gap-2">
                            <Badge className={getCategoryColor(exercise.category)}>
                              {toTitleCase(exercise.category)}
                            </Badge>
                            <Badge className={getDifficultyColor(exercise.difficulty)}>
                              {toTitleCase(exercise.difficulty)}
                            </Badge>
                          </div>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="text-center">
                              <Target className="h-6 w-6 mx-auto text-blue-600 mb-1" />
                              <p className="text-sm text-gray-600">Sets</p>
                              <p className="font-semibold">{exercise.sets}</p>
                            </div>
                            <div className="text-center">
                              <RotateCcw className="h-6 w-6 mx-auto text-green-600 mb-1" />
                              <p className="text-sm text-gray-600">Reps</p>
                              <p className="font-semibold">{exercise.reps}</p>
                            </div>
                            <div className="text-center">
                              <Clock className="h-6 w-6 mx-auto text-purple-600 mb-1" />
                              <p className="text-sm text-gray-600">Duration</p>
                              <p className="font-semibold">{exercise.duration}min</p>
                            </div>
                            <div className="text-center">
                              <Flame className="h-6 w-6 mx-auto text-red-600 mb-1" />
                              <p className="text-sm text-gray-600">Calories</p>
                              <p className="font-semibold">{exercise.calories}</p>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Muscle Groups</h4>
                            <div className="flex flex-wrap gap-2">
                              {exercise.muscleGroups.map(mg => (
                                <Badge key={mg} variant="outline">
                                  {toTitleCase(mg)}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Equipment</h4>
                            <Badge variant="outline">{toTitleCase(exercise.equipment)}</Badge>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-2">Instructions</h4>
                            <ol className="list-decimal list-inside space-y-1">
                              {exercise.instructions.map((instruction, index) => (
                                <li key={index} className="text-sm text-gray-700">
                                  {instruction}
                                </li>
                              ))}
                            </ol>
                          </div>
                          {exercise.tips && exercise.tips.length > 0 && (
                            <div>
                              <h4 className="font-semibold mb-2">Tips</h4>
                              <ul className="list-disc list-inside space-y-1">
                                {exercise.tips.map((tip, index) => (
                                  <li key={index} className="text-sm text-gray-700">
                                    {tip}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleEditExercise(exercise)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => handleDeleteExercise(exercise.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="divide-y">
              {filteredExercises.map(exercise => {
                const Icon = getCategoryIcon(exercise.category);
                return (
                  <div key={exercise.id} className="p-6 hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <Icon className="h-6 w-6 text-blue-600" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-semibold text-lg">{exercise.name}</h3>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => toggleFavorite(exercise.id)}
                              className="p-1"
                            >
                              <Star 
                                className={cn(
                                  "h-4 w-4",
                                  exercise.isFavorite ? "fill-yellow-400 text-yellow-400" : "text-gray-400"
                                )} 
                              />
                            </Button>
                          </div>
                          <div className="flex flex-wrap gap-2 mb-2">
                            <Badge className={getCategoryColor(exercise.category)}>
                              {toTitleCase(exercise.category)}
                            </Badge>
                            <Badge className={getDifficultyColor(exercise.difficulty)}>
                              {toTitleCase(exercise.difficulty)}
                            </Badge>
                            {exercise.muscleGroups.slice(0, 3).map(mg => (
                              <Badge key={mg} variant="outline" className="text-xs">
                                {toTitleCase(mg)}
                              </Badge>
                            ))}
                            {exercise.muscleGroups.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{exercise.muscleGroups.length - 3} more
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-6 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Target className="h-4 w-4" />
                              {exercise.sets} sets
                            </span>
                            <span className="flex items-center gap-1">
                              <RotateCcw className="h-4 w-4" />
                              {exercise.reps} reps
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {exercise.duration}min
                            </span>
                            <span className="flex items-center gap-1">
                              <Flame className="h-4 w-4" />
                              {exercise.calories} cal
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm">
                          <Play className="h-4 w-4 mr-2" />
                          Start
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm">
                              <BookOpen className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle className="flex items-center gap-2">
                                <Icon className="h-5 w-5" />
                                {exercise.name}
                              </DialogTitle>
                            </DialogHeader>
                            {/* Same dialog content as grid view */}
                          </DialogContent>
                        </Dialog>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleEditExercise(exercise)}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleDeleteExercise(exercise.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {filteredExercises.length === 0 && (
        <Card>
          <CardContent className="p-12 text-center">
            <BookOpen className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No exercises found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search criteria or add a new exercise to get started.
            </p>
            <Button onClick={() => setIsCreateDialogOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Exercise
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Edit Exercise Dialog */}
      <Dialog open={!!editingExercise} onOpenChange={(open) => !open && setEditingExercise(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Exercise</DialogTitle>
            <DialogDescription>
              Update the exercise details and specifications.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Exercise Name</Label>
                <Input
                  id="edit-name"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="e.g., Push-ups"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-category">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    {EXERCISE_CATEGORIES.map(category => (
                      <SelectItem key={category} value={category}>
                        {toTitleCase(category)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Muscle Groups</Label>
              <div className="flex flex-wrap gap-2 mb-2">
                {formData.muscleGroups.map(mg => (
                  <Badge
                    key={mg}
                    variant="secondary"
                    className="cursor-pointer"
                    onClick={() => removeMuscleGroup(mg)}
                  >
                    {toTitleCase(mg)} ×
                  </Badge>
                ))}
              </div>
              <Select onValueChange={addMuscleGroup}>
                <SelectTrigger>
                  <SelectValue placeholder="Add muscle group" />
                </SelectTrigger>
                <SelectContent>
                  {MUSCLE_GROUPS.filter(mg => !formData.muscleGroups.includes(mg)).map(mg => (
                    <SelectItem key={mg} value={mg}>
                      {toTitleCase(mg)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-equipment">Equipment</Label>
                <Select
                  value={formData.equipment}
                  onValueChange={(value) => setFormData(prev => ({ ...prev, equipment: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select equipment" />
                  </SelectTrigger>
                  <SelectContent>
                    {EQUIPMENT_TYPES.map(equipment => (
                      <SelectItem key={equipment} value={equipment}>
                        {toTitleCase(equipment)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-difficulty">Difficulty</Label>
                <Select
                  value={formData.difficulty}
                  onValueChange={(value: 'beginner' | 'intermediate' | 'advanced') => 
                    setFormData(prev => ({ ...prev, difficulty: value }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-sets">Sets</Label>
                <Input
                  id="edit-sets"
                  type="number"
                  value={formData.sets}
                  onChange={(e) => setFormData(prev => ({ ...prev, sets: parseInt(e.target.value) || 0 }))}
                  min="1"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-reps">Reps</Label>
                <Input
                  id="edit-reps"
                  value={formData.reps}
                  onChange={(e) => setFormData(prev => ({ ...prev, reps: e.target.value }))}
                  placeholder="e.g., 10-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-duration">Duration (min)</Label>
                <Input
                  id="edit-duration"
                  type="number"
                  value={formData.duration}
                  onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) || 0 }))}
                  min="1"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-calories">Calories</Label>
                <Input
                  id="edit-calories"
                  type="number"
                  value={formData.calories}
                  onChange={(e) => setFormData(prev => ({ ...prev, calories: parseInt(e.target.value) || 0 }))}
                  min="1"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-instructions">Instructions</Label>
              <Textarea
                id="edit-instructions"
                value={formData.instructions}
                onChange={(e) => setFormData(prev => ({ ...prev, instructions: e.target.value }))}
                placeholder="Enter each instruction on a new line..."
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="edit-tips">Tips (Optional)</Label>
              <Textarea
                id="edit-tips"
                value={formData.tips}
                onChange={(e) => setFormData(prev => ({ ...prev, tips: e.target.value }))}
                placeholder="Enter each tip on a new line..."
                rows={3}
              />
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setEditingExercise(null)}>
                Cancel
              </Button>
              <Button onClick={handleUpdateExercise} disabled={!formData.name || !formData.category}>
                Update Exercise
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}