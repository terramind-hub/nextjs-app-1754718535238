'use client';

import { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { EXERCISE_CATEGORIES, MUSCLE_GROUPS, EQUIPMENT_TYPES, SAMPLE_EXERCISES } from '@/lib/data';
import { cn, toTitleCase } from '@/lib/utils';
import { Search, Filter, Plus, Dumbbell, Target, Clock, BarChart3, Heart, Zap } from 'lucide-react';

interface ExerciseLibraryProps {
  onSelectExercise?: (exercise: any) => void;
  selectedExercises?: string[];
  showAddButton?: boolean;
}

export default function ExerciseLibrary({ 
  onSelectExercise, 
  selectedExercises = [], 
  showAddButton = true 
}: ExerciseLibraryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedMuscleGroup, setSelectedMuscleGroup] = useState<string>('all');
  const [selectedEquipment, setSelectedEquipment] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newExercise, setNewExercise] = useState({
    name: '',
    category: '',
    muscleGroups: [] as string[],
    equipment: '',
    description: '',
    instructions: '',
    difficulty: 'beginner' as 'beginner' | 'intermediate' | 'advanced'
  });

  // Filter exercises based on search and filters
  const filteredExercises = useMemo(() => {
    return SAMPLE_EXERCISES.filter(exercise => {
      const matchesSearch = exercise.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           exercise.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || exercise.category === selectedCategory;
      const matchesMuscleGroup = selectedMuscleGroup === 'all' || 
                                exercise.muscleGroups.includes(selectedMuscleGroup);
      const matchesEquipment = selectedEquipment === 'all' || exercise.equipment === selectedEquipment;

      return matchesSearch && matchesCategory && matchesMuscleGroup && matchesEquipment;
    });
  }, [searchTerm, selectedCategory, selectedMuscleGroup, selectedEquipment]);

  // Group exercises by category
  const exercisesByCategory = useMemo(() => {
    const grouped: Record<string, any[]> = {};
    filteredExercises.forEach(exercise => {
      if (!grouped[exercise.category]) {
        grouped[exercise.category] = [];
      }
      grouped[exercise.category].push(exercise);
    });
    return grouped;
  }, [filteredExercises]);

  const handleAddExercise = () => {
    // In a real app, this would save to a database
    console.log('Adding new exercise:', newExercise);
    setIsAddDialogOpen(false);
    setNewExercise({
      name: '',
      category: '',
      muscleGroups: [],
      equipment: '',
      description: '',
      instructions: '',
      difficulty: 'beginner'
    });
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'strength':
        return <Dumbbell className="h-4 w-4" />;
      case 'cardio':
        return <Heart className="h-4 w-4" />;
      case 'flexibility':
        return <Zap className="h-4 w-4" />;
      case 'sports':
        return <Target className="h-4 w-4" />;
      default:
        return <BarChart3 className="h-4 w-4" />;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'advanced':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'strength':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'cardio':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'flexibility':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'sports':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Exercise Library</h2>
          <p className="text-muted-foreground">
            Browse and discover exercises for your workouts
          </p>
        </div>
        {showAddButton && (
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Exercise
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Exercise</DialogTitle>
                <DialogDescription>
                  Create a custom exercise to add to your library
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="exercise-name">Exercise Name</Label>
                    <Input
                      id="exercise-name"
                      value={newExercise.name}
                      onChange={(e) => setNewExercise({ ...newExercise, name: e.target.value })}
                      placeholder="Enter exercise name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="exercise-category">Category</Label>
                    <Select
                      value={newExercise.category}
                      onValueChange={(value) => setNewExercise({ ...newExercise, category: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        {EXERCISE_CATEGORIES.map((category) => (
                          <SelectItem key={category} value={category}>
                            {toTitleCase(category)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="exercise-equipment">Equipment</Label>
                    <Select
                      value={newExercise.equipment}
                      onValueChange={(value) => setNewExercise({ ...newExercise, equipment: value })}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select equipment" />
                      </SelectTrigger>
                      <SelectContent>
                        {EQUIPMENT_TYPES.map((equipment) => (
                          <SelectItem key={equipment} value={equipment}>
                            {toTitleCase(equipment)}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="exercise-difficulty">Difficulty</Label>
                    <Select
                      value={newExercise.difficulty}
                      onValueChange={(value: 'beginner' | 'intermediate' | 'advanced') => 
                        setNewExercise({ ...newExercise, difficulty: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select difficulty" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="exercise-description">Description</Label>
                  <Textarea
                    id="exercise-description"
                    value={newExercise.description}
                    onChange={(e) => setNewExercise({ ...newExercise, description: e.target.value })}
                    placeholder="Brief description of the exercise"
                    rows={3}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="exercise-instructions">Instructions</Label>
                  <Textarea
                    id="exercise-instructions"
                    value={newExercise.instructions}
                    onChange={(e) => setNewExercise({ ...newExercise, instructions: e.target.value })}
                    placeholder="Step-by-step instructions"
                    rows={4}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleAddExercise}>
                  Add Exercise
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>

      {/* Search and Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Search & Filter
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search exercises..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Category</Label>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  {EXERCISE_CATEGORIES.map((category) => (
                    <SelectItem key={category} value={category}>
                      {toTitleCase(category)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Muscle Group</Label>
              <Select value={selectedMuscleGroup} onValueChange={setSelectedMuscleGroup}>
                <SelectTrigger>
                  <SelectValue placeholder="All Muscle Groups" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Muscle Groups</SelectItem>
                  {MUSCLE_GROUPS.map((group) => (
                    <SelectItem key={group} value={group}>
                      {toTitleCase(group)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Equipment</Label>
              <Select value={selectedEquipment} onValueChange={setSelectedEquipment}>
                <SelectTrigger>
                  <SelectValue placeholder="All Equipment" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Equipment</SelectItem>
                  {EQUIPMENT_TYPES.map((equipment) => (
                    <SelectItem key={equipment} value={equipment}>
                      {toTitleCase(equipment)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Active Filters */}
          {(selectedCategory !== 'all' || selectedMuscleGroup !== 'all' || selectedEquipment !== 'all' || searchTerm) && (
            <div className="flex flex-wrap gap-2">
              {searchTerm && (
                <Badge variant="secondary" className="gap-1">
                  Search: {searchTerm}
                  <button
                    onClick={() => setSearchTerm('')}
                    className="ml-1 hover:bg-muted rounded-full p-0.5"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {selectedCategory !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  Category: {toTitleCase(selectedCategory)}
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className="ml-1 hover:bg-muted rounded-full p-0.5"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {selectedMuscleGroup !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  Muscle: {toTitleCase(selectedMuscleGroup)}
                  <button
                    onClick={() => setSelectedMuscleGroup('all')}
                    className="ml-1 hover:bg-muted rounded-full p-0.5"
                  >
                    ×
                  </button>
                </Badge>
              )}
              {selectedEquipment !== 'all' && (
                <Badge variant="secondary" className="gap-1">
                  Equipment: {toTitleCase(selectedEquipment)}
                  <button
                    onClick={() => setSelectedEquipment('all')}
                    className="ml-1 hover:bg-muted rounded-full p-0.5"
                  >
                    ×
                  </button>
                </Badge>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Results */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {filteredExercises.length} exercise{filteredExercises.length !== 1 ? 's' : ''} found
          </p>
        </div>

        {/* Exercise Categories Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">All</TabsTrigger>
            {EXERCISE_CATEGORIES.map((category) => (
              <TabsTrigger key={category} value={category}>
                {toTitleCase(category)}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="all" className="space-y-4">
            {Object.entries(exercisesByCategory).map(([category, exercises]) => (
              <div key={category} className="space-y-3">
                <div className="flex items-center gap-2">
                  {getCategoryIcon(category)}
                  <h3 className="text-lg font-semibold">{toTitleCase(category)}</h3>
                  <Badge variant="outline">{exercises.length}</Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {exercises.map((exercise) => (
                    <Card 
                      key={exercise.id} 
                      className={cn(
                        "cursor-pointer transition-all hover:shadow-md",
                        selectedExercises.includes(exercise.id) && "ring-2 ring-primary"
                      )}
                      onClick={() => onSelectExercise?.(exercise)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <CardTitle className="text-base">{exercise.name}</CardTitle>
                          <Badge className={cn("text-xs", getDifficultyColor(exercise.difficulty))}>
                            {toTitleCase(exercise.difficulty)}
                          </Badge>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          <Badge className={cn("text-xs", getCategoryColor(exercise.category))}>
                            {toTitleCase(exercise.category)}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            {toTitleCase(exercise.equipment)}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {exercise.description}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {exercise.muscleGroups.slice(0, 3).map((muscle) => (
                            <Badge key={muscle} variant="secondary" className="text-xs">
                              {toTitleCase(muscle)}
                            </Badge>
                          ))}
                          {exercise.muscleGroups.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{exercise.muscleGroups.length - 3} more
                            </Badge>
                          )}
                        </div>
                        {exercise.estimatedDuration && (
                          <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {exercise.estimatedDuration} min
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </TabsContent>

          {EXERCISE_CATEGORIES.map((category) => (
            <TabsContent key={category} value={category} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredExercises
                  .filter(exercise => exercise.category === category)
                  .map((exercise) => (
                    <Card 
                      key={exercise.id} 
                      className={cn(
                        "cursor-pointer transition-all hover:shadow-md",
                        selectedExercises.includes(exercise.id) && "ring-2 ring-primary"
                      )}
                      onClick={() => onSelectExercise?.(exercise)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <CardTitle className="text-base">{exercise.name}</CardTitle>
                          <Badge className={cn("text-xs", getDifficultyColor(exercise.difficulty))}>
                            {toTitleCase(exercise.difficulty)}
                          </Badge>
                        </div>
                        <Badge variant="outline" className="text-xs w-fit">
                          {toTitleCase(exercise.equipment)}
                        </Badge>
                      </CardHeader>
                      <CardContent className="pt-0">
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {exercise.description}
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {exercise.muscleGroups.slice(0, 3).map((muscle) => (
                            <Badge key={muscle} variant="secondary" className="text-xs">
                              {toTitleCase(muscle)}
                            </Badge>
                          ))}
                          {exercise.muscleGroups.length > 3 && (
                            <Badge variant="secondary" className="text-xs">
                              +{exercise.muscleGroups.length - 3} more
                            </Badge>
                          )}
                        </div>
                        {exercise.estimatedDuration && (
                          <div className="flex items-center gap-1 mt-2 text-xs text-muted-foreground">
                            <Clock className="h-3 w-3" />
                            {exercise.estimatedDuration} min
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {filteredExercises.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Search className="h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No exercises found</h3>
              <p className="text-muted-foreground text-center max-w-md">
                Try adjusting your search terms or filters to find exercises that match your criteria.
              </p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                  setSelectedMuscleGroup('all');
                  setSelectedEquipment('all');
                }}
              >
                Clear all filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}