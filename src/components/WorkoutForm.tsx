'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { EXERCISE_CATEGORIES, SAMPLE_EXERCISES } from '@/lib/data';
import { generateId, formatDateTime } from '@/lib/utils';
import { Plus, Trash2, Clock, Target, Weight, RotateCcw } from 'lucide-react';

interface Exercise {
  id: string;
  name: string;
  category: string;
  sets: number;
  reps: number;
  weight?: number;
  duration?: number;
  distance?: number;
  restTime?: number;
  notes?: string;
}

interface WorkoutFormData {
  name: string;
  date: string;
  duration: number;
  exercises: Exercise[];
  notes: string;
  caloriesBurned?: number;
}

interface WorkoutFormProps {
  onSubmit: (workout: WorkoutFormData) => void;
  initialData?: Partial<WorkoutFormData>;
  isEditing?: boolean;
}

export default function WorkoutForm({ onSubmit, initialData, isEditing = false }: WorkoutFormProps) {
  const [formData, setFormData] = useState<WorkoutFormData>({
    name: initialData?.name || '',
    date: initialData?.date || new Date().toISOString().split('T')[0],
    duration: initialData?.duration || 0,
    exercises: initialData?.exercises || [],
    notes: initialData?.notes || '',
    caloriesBurned: initialData?.caloriesBurned || 0,
  });

  const [selectedExercise, setSelectedExercise] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const addExercise = () => {
    if (!selectedExercise) return;

    const exercise = SAMPLE_EXERCISES.find(ex => ex.id === selectedExercise);
    if (!exercise) return;

    const newExercise: Exercise = {
      id: generateId(),
      name: exercise.name,
      category: exercise.category,
      sets: 3,
      reps: 10,
      weight: exercise.category === 'strength' ? 50 : undefined,
      duration: exercise.category === 'cardio' ? 30 : undefined,
      distance: exercise.category === 'cardio' ? 5 : undefined,
      restTime: 60,
      notes: '',
    };

    setFormData(prev => ({
      ...prev,
      exercises: [...prev.exercises, newExercise],
    }));

    setSelectedExercise('');
  };

  const removeExercise = (exerciseId: string) => {
    setFormData(prev => ({
      ...prev,
      exercises: prev.exercises.filter(ex => ex.id !== exerciseId),
    }));
  };

  const updateExercise = (exerciseId: string, field: keyof Exercise, value: any) => {
    setFormData(prev => ({
      ...prev,
      exercises: prev.exercises.map(ex =>
        ex.id === exerciseId ? { ...ex, [field]: value } : ex
      ),
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim() || formData.exercises.length === 0) {
      alert('Please provide a workout name and add at least one exercise.');
      return;
    }

    onSubmit(formData);
  };

  const filteredExercises = selectedCategory
    ? SAMPLE_EXERCISES.filter(ex => ex.category === selectedCategory)
    : SAMPLE_EXERCISES;

  const getCategoryColor = (category: string) => {
    const colors = {
      strength: 'bg-blue-100 text-blue-800',
      cardio: 'bg-red-100 text-red-800',
      flexibility: 'bg-green-100 text-green-800',
      sports: 'bg-purple-100 text-purple-800',
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Target className="h-5 w-5" />
          {isEditing ? 'Edit Workout' : 'Log New Workout'}
        </CardTitle>
        <CardDescription>
          {isEditing ? 'Update your workout details' : 'Track your exercises and performance'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Workout Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="workout-name">Workout Name</Label>
              <Input
                id="workout-name"
                type="text"
                placeholder="e.g., Morning Strength Training"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="workout-date">Date</Label>
              <Input
                id="workout-date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (minutes)</Label>
              <Input
                id="duration"
                type="number"
                min="1"
                placeholder="60"
                value={formData.duration || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, duration: parseInt(e.target.value) || 0 }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="calories">Calories Burned (optional)</Label>
              <Input
                id="calories"
                type="number"
                min="0"
                placeholder="300"
                value={formData.caloriesBurned || ''}
                onChange={(e) => setFormData(prev => ({ ...prev, caloriesBurned: parseInt(e.target.value) || 0 }))}
              />
            </div>
          </div>

          <Separator />

          {/* Exercise Selection */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Add Exercises
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label>Category Filter</Label>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue placeholder="All categories" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">All categories</SelectItem>
                    {EXERCISE_CATEGORIES.map(category => (
                      <SelectItem key={category} value={category}>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label>Exercise</Label>
                <Select value={selectedExercise} onValueChange={setSelectedExercise}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select exercise" />
                  </SelectTrigger>
                  <SelectContent>
                    {filteredExercises.map(exercise => (
                      <SelectItem key={exercise.id} value={exercise.id}>
                        {exercise.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex items-end">
                <Button type="button" onClick={addExercise} disabled={!selectedExercise}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Exercise
                </Button>
              </div>
            </div>
          </div>

          {/* Exercise List */}
          {formData.exercises.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Workout Exercises</h3>
              <div className="space-y-4">
                {formData.exercises.map((exercise, index) => (
                  <Card key={exercise.id} className="p-4">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{index + 1}. {exercise.name}</span>
                        <Badge className={getCategoryColor(exercise.category)}>
                          {exercise.category}
                        </Badge>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeExercise(exercise.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                      <div className="space-y-2">
                        <Label className="text-xs">Sets</Label>
                        <Input
                          type="number"
                          min="1"
                          value={exercise.sets}
                          onChange={(e) => updateExercise(exercise.id, 'sets', parseInt(e.target.value) || 1)}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="text-xs">Reps</Label>
                        <Input
                          type="number"
                          min="1"
                          value={exercise.reps}
                          onChange={(e) => updateExercise(exercise.id, 'reps', parseInt(e.target.value) || 1)}
                        />
                      </div>

                      {exercise.category === 'strength' && (
                        <div className="space-y-2">
                          <Label className="text-xs flex items-center gap-1">
                            <Weight className="h-3 w-3" />
                            Weight (kg)
                          </Label>
                          <Input
                            type="number"
                            min="0"
                            step="0.5"
                            value={exercise.weight || ''}
                            onChange={(e) => updateExercise(exercise.id, 'weight', parseFloat(e.target.value) || 0)}
                          />
                        </div>
                      )}

                      {exercise.category === 'cardio' && (
                        <>
                          <div className="space-y-2">
                            <Label className="text-xs flex items-center gap-1">
                              <Clock className="h-3 w-3" />
                              Duration (min)
                            </Label>
                            <Input
                              type="number"
                              min="1"
                              value={exercise.duration || ''}
                              onChange={(e) => updateExercise(exercise.id, 'duration', parseInt(e.target.value) || 0)}
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label className="text-xs">Distance (km)</Label>
                            <Input
                              type="number"
                              min="0"
                              step="0.1"
                              value={exercise.distance || ''}
                              onChange={(e) => updateExercise(exercise.id, 'distance', parseFloat(e.target.value) || 0)}
                            />
                          </div>
                        </>
                      )}

                      <div className="space-y-2">
                        <Label className="text-xs flex items-center gap-1">
                          <RotateCcw className="h-3 w-3" />
                          Rest (sec)
                        </Label>
                        <Input
                          type="number"
                          min="0"
                          value={exercise.restTime || ''}
                          onChange={(e) => updateExercise(exercise.id, 'restTime', parseInt(e.target.value) || 0)}
                        />
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      <Label className="text-xs">Exercise Notes</Label>
                      <Textarea
                        placeholder="Add notes about this exercise..."
                        value={exercise.notes || ''}
                        onChange={(e) => updateExercise(exercise.id, 'notes', e.target.value)}
                        className="min-h-[60px]"
                      />
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          <Separator />

          {/* Workout Notes */}
          <div className="space-y-2">
            <Label htmlFor="workout-notes">Workout Notes</Label>
            <Textarea
              id="workout-notes"
              placeholder="How did the workout feel? Any observations or achievements..."
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              className="min-h-[100px]"
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline">
              Cancel
            </Button>
            <Button type="submit" disabled={!formData.name.trim() || formData.exercises.length === 0}>
              {isEditing ? 'Update Workout' : 'Save Workout'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}