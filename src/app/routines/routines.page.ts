import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FitnessService } from '../services/fitness.service';
import { Routine } from '../models/routine.model';

@Component({
  selector: 'app-routines',
  templateUrl: 'routines.page.html',
  styleUrls: ['routines.page.scss']
})
export class RoutinesPage implements OnInit {

  routines: Routine[] = [];
  filteredRoutines: Routine[] = [];
  filters = ['Todas', 'Cardio', 'Fuerza', 'HIIT', 'Yoga'];
  activeFilter = 'Todas';

  private filterMap: Record<string, string[]> = {
    'Todas':   [],
    'Cardio':  ['Cardiovascular'],
    'Fuerza':  ['Musculación'],
    'HIIT':    ['Alta Intensidad por Intervalos'],
    'Yoga':    ['Flexibilidad & Mindfulness']
  };

  constructor(
    private fitnessService: FitnessService,
    private router: Router
  ) {}

  ngOnInit() {
    this.fitnessService.getRoutines().subscribe(data => {
      this.routines = data;
      this.filteredRoutines = data;
    });
  }

  setFilter(filter: string) {
    this.activeFilter = filter;
    const types = this.filterMap[filter];
    this.filteredRoutines = types.length === 0
      ? this.routines
      : this.routines.filter(r => types.includes(r.type));
  }

  openDetail(id: number) {
    this.router.navigate(['/routine-detail', id]);
  }

  getAccentClass(id: number): string {
    const map: Record<number, string> = { 0: 'accent-cardio', 1: 'accent-strength', 2: 'accent-hiit', 3: 'accent-yoga' };
    return map[id] ?? '';
  }

  getDiffClass(difficulty: string): string {
    const map: Record<string, string> = {
      'Fácil': 'badge-easy',
      'Medio': 'badge-medium',
      'Difícil': 'badge-hard'
    };
    return map[difficulty] ?? '';
  }
}
