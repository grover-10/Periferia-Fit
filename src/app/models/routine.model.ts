export interface Exercise {
  name: string;
  detail: string;
  emoji: string;
}

export interface Routine {
  id: number;
  emoji: string;
  name: string;
  type: string;
  typeIcon: string;
  duration: string;
  calories: string;
  intensity: string;
  difficulty: 'Fácil' | 'Medio' | 'Difícil';
  diffClass: 'diff-easy' | 'diff-medium' | 'diff-hard';
  colorAccent: string;
  description: string;
  exercises: Exercise[];
}

export interface ActivityData {
  date: string;
  totalTime: string;
  distance: number;
  avgPace: string;
  caloriesBurned: number;
  steps: number;
  heartRate: number;
  heartRateZone: string;
}

export interface WeeklyStats {
  totalExercises: number;
  totalWeeklyMinutes: number;
  avgCaloriesBurned: number;
  dailyCalories: number[];
  activityMinutes: { label: string; minutes: number; color: string }[];
  goals: GoalProgress[];
  achievements: Achievement[];
}

export interface GoalProgress {
  label: string;
  emoji: string;
  current: number;
  target: number;
  color: string;
}

export interface Achievement {
  emoji: string;
  name: string;
  description: string;
  points: number;
  bgColor: string;
}
