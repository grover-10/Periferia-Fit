import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Routine, ActivityData, WeeklyStats } from '../models/routine.model';

@Injectable({
  providedIn: 'root'
})
export class FitnessService {

  // ─── JSON data (simulates API / local JSON file) ───────────────────────────
  private routinesData: Routine[] = [
    {
      id: 0,
      emoji: '🏃',
      name: 'Cardio Básico',
      type: 'Cardiovascular',
      typeIcon: '🏃',
      duration: '45 min',
      calories: '320 kcal',
      intensity: 'Media',
      difficulty: 'Fácil',
      diffClass: 'diff-easy',
      colorAccent: '#63d3ff',
      description: 'Rutina de cardio de baja a media intensidad ideal para mejorar la resistencia cardiovascular y quemar calorías de forma sostenida. Perfecta para principiantes y para días de recuperación activa.',
      exercises: [
        { name: 'Calentamiento dinámico', detail: '5 min · Movimientos articulares', emoji: '🌀' },
        { name: 'Trote a ritmo moderado', detail: '15 min · 130-140 bpm', emoji: '🏃' },
        { name: 'Ciclismo estacionario', detail: '10 min · Resistencia media', emoji: '🚴' },
        { name: 'Saltar la cuerda', detail: '8 min · 3 series de 2:30 min', emoji: '🪀' },
        { name: 'Caminata rápida', detail: '5 min · Zona de enfriamiento', emoji: '🚶' },
        { name: 'Estiramiento final', detail: '7 min · Músculos principales', emoji: '🧘' }
      ]
    },
    {
      id: 1,
      emoji: '💪',
      name: 'Entrenamiento de Fuerza',
      type: 'Musculación',
      typeIcon: '💪',
      duration: '60 min',
      calories: '380 kcal',
      intensity: 'Alta',
      difficulty: 'Medio',
      diffClass: 'diff-medium',
      colorAccent: '#be80ff',
      description: 'Entrenamiento de fuerza con pesas libres y máquinas. Trabaja los principales grupos musculares con enfoque en hipertrofia y tonificación muscular.',
      exercises: [
        { name: 'Calentamiento muscular', detail: '8 min · Banda elástica y movilidad', emoji: '🔄' },
        { name: 'Press de banca', detail: '4 x 10 rep · 70% 1RM', emoji: '🏋️' },
        { name: 'Sentadillas con barra', detail: '4 x 12 rep · 65% 1RM', emoji: '⬇️' },
        { name: 'Peso muerto', detail: '3 x 8 rep · 75% 1RM', emoji: '🔝' },
        { name: 'Dominadas asistidas', detail: '3 x 10 rep · Peso corporal', emoji: '⬆️' },
        { name: 'Core y abdominales', detail: '3 series · Planchas y crunches', emoji: '🎯' },
        { name: 'Estiramiento profundo', detail: '10 min · Foam roller + stretching', emoji: '🌿' }
      ]
    },
    {
      id: 2,
      emoji: '⚡',
      name: 'Rutina HIIT',
      type: 'Alta Intensidad por Intervalos',
      typeIcon: '⚡',
      duration: '30 min',
      calories: '420 kcal',
      intensity: 'Muy Alta',
      difficulty: 'Difícil',
      diffClass: 'diff-hard',
      colorAccent: '#ff548f',
      description: 'Entrenamiento de alta intensidad por intervalos diseñado para maximizar la quema de calorías y mejorar el VO2 máx. 6 rondas de trabajo explosivo intercaladas con recuperación activa.',
      exercises: [
        { name: 'Activación cardiovascular', detail: '5 min · Jumping jacks + rodillas altas', emoji: '🔥' },
        { name: 'Burpees explosivos', detail: '40 seg trabajo / 20 seg descanso × 6', emoji: '💥' },
        { name: 'Mountain climbers', detail: '40 seg trabajo / 20 seg descanso × 6', emoji: '⛰️' },
        { name: 'Box jumps', detail: '40 seg trabajo / 20 seg descanso × 6', emoji: '📦' },
        { name: 'Sprint en sitio', detail: '40 seg trabajo / 20 seg descanso × 6', emoji: '⚡' },
        { name: 'Recuperación activa', detail: '5 min · Caminata + respiración', emoji: '💨' }
      ]
    },
    {
      id: 3,
      emoji: '🧘',
      name: 'Yoga y Estiramiento',
      type: 'Flexibilidad & Mindfulness',
      typeIcon: '🧘',
      duration: '50 min',
      calories: '180 kcal',
      intensity: 'Baja',
      difficulty: 'Fácil',
      diffClass: 'diff-easy',
      colorAccent: '#9061c2',
      description: 'Sesión de yoga y estiramiento profundo para mejorar la flexibilidad, reducir el estrés y recuperar el cuerpo. Ideal para días de descanso activo y como complemento al entrenamiento intenso.',
      exercises: [
        { name: 'Pranayama (respiración)', detail: '5 min · Respiración 4-7-8', emoji: '💨' },
        { name: 'Saludo al Sol', detail: '10 min · 5 rondas completas', emoji: '☀️' },
        { name: 'Posturas en pie', detail: '15 min · Guerrero I, II y III', emoji: '⚔️' },
        { name: 'Posturas en suelo', detail: '10 min · Paloma, torsiones', emoji: '🌀' },
        { name: 'Yin Yoga', detail: '5 min · Posturas sostenidas 3+ min', emoji: '🌙' },
        { name: 'Savasana', detail: '5 min · Relajación final', emoji: '😌' }
      ]
    }
  ];

  private activityData: ActivityData = {
    date: 'Jueves, 12 Marzo 2026',
    totalTime: '42:18',
    distance: 6.8,
    avgPace: "5'42\"",
    caloriesBurned: 387,
    steps: 8420,
    heartRate: 138,
    heartRateZone: 'Zona Aeróbica'
  };

  private weeklyStats: WeeklyStats = {
    totalExercises: 12,
    totalWeeklyMinutes: 252,
    avgCaloriesBurned: 568,
    dailyCalories: [320, 0, 380, 420, 387, 0, 340],
    activityMinutes: [
      { label: 'Cardio', minutes: 45, color: '#ff548f' },
      { label: 'Fuerza', minutes: 60, color: '#9061c2' },
      { label: 'HIIT', minutes: 30, color: '#63d3ff' },
      { label: 'Yoga', minutes: 50, color: '#be80ff' }
    ],
    goals: [
      { label: 'Cardio', emoji: '🏃', current: 2, target: 3, color: 'linear-gradient(90deg, #63d3ff, #02779e)' },
      { label: 'Fuerza', emoji: '💪', current: 2, target: 2, color: 'linear-gradient(90deg, #ff548f, #9061c2)' },
      { label: 'HIIT', emoji: '⚡', current: 1, target: 2, color: 'linear-gradient(90deg, #9061c2, #be80ff)' },
      { label: 'Calorías', emoji: '🔥', current: 2840, target: 3000, color: 'linear-gradient(90deg, #ff548f, #ff8c00)' }
    ],
    achievements: [
      { emoji: '🔥', name: 'Semana de Fuego', description: '5 sesiones completadas en 7 días', points: 500, bgColor: 'rgba(255,84,143,0.15)' },
      { emoji: '⚡', name: 'Velocista', description: 'Ritmo menor a 5\'30" por km', points: 300, bgColor: 'rgba(99,211,255,0.15)' },
      { emoji: '💪', name: 'Fuerza Total', description: 'Meta de fuerza semanal cumplida', points: 250, bgColor: 'rgba(190,128,255,0.15)' }
    ]
  };

  // ─── Public API methods ────────────────────────────────────────────────────

  getRoutines(): Observable<Routine[]> {
    return of(this.routinesData);
  }

  getRoutineById(id: number): Observable<Routine | undefined> {
    return of(this.routinesData.find(r => r.id === id));
  }

  getActivityData(): Observable<ActivityData> {
    return of(this.activityData);
  }

  getWeeklyStats(): Observable<WeeklyStats> {
    return of(this.weeklyStats);
  }
}
