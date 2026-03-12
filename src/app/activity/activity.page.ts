import { Component, OnInit } from '@angular/core';
import { FitnessService } from '../services/fitness.service';
import { ActivityData } from '../models/routine.model';

@Component({
  selector: 'app-activity',
  templateUrl: 'activity.page.html',
  styleUrls: ['activity.page.scss']
})
export class ActivityPage implements OnInit {

  activity: ActivityData | undefined;

  history = [
    { name: 'Cardio Básico', when: 'Ayer', duration: '45 min', calories: 320, color: '#ff548f' },
    { name: 'Entrenamiento Fuerza', when: 'Hace 2 días', duration: '60 min', calories: 380, color: '#be80ff' },
    { name: 'Rutina HIIT', when: 'Hace 3 días', duration: '30 min', calories: 420, color: '#63d3ff' }
  ];

  constructor(private fitnessService: FitnessService) {}

  ngOnInit() {
    this.fitnessService.getActivityData().subscribe(data => {
      this.activity = data;
    });
  }
}
