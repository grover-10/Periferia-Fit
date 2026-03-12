import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ToastController } from '@ionic/angular';
import { FitnessService } from '../services/fitness.service';
import { Routine } from '../models/routine.model';

@Component({
  selector: 'app-routine-detail',
  templateUrl: 'routine-detail.page.html',
  styleUrls: ['routine-detail.page.scss']
})
export class RoutineDetailPage implements OnInit {

  routine: Routine | undefined;

  constructor(
    private route: ActivatedRoute,
    private fitnessService: FitnessService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.fitnessService.getRoutineById(id).subscribe(r => {
      this.routine = r;
    });
  }

  getAccentClass(id: number): string {
    const map: Record<number, string> = {
      0: 'hero-cardio', 1: 'hero-strength', 2: 'hero-hiit', 3: 'hero-yoga'
    };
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

  async startRoutine() {
    const toast = await this.toastCtrl.create({
      message: `🚀 ¡Iniciando ${this.routine?.name}!`,
      duration: 2000,
      position: 'top',
      cssClass: 'start-toast',
      color: 'primary'
    });
    await toast.present();
  }
}
