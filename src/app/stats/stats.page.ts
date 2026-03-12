import { Component, OnInit, AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { FitnessService } from '../services/fitness.service';
import { WeeklyStats } from '../models/routine.model';

Chart.register(...registerables);

@Component({
  selector: 'app-stats',
  templateUrl: 'stats.page.html',
  styleUrls: ['stats.page.scss']
})
export class StatsPage implements OnInit, AfterViewInit {

  @ViewChild('caloriesChart') caloriesChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('activityChart') activityChartRef!: ElementRef<HTMLCanvasElement>;

  stats: WeeklyStats | undefined;
  private caloriesChart: Chart | undefined;
  private activityChart: Chart | undefined;

  constructor(private fitnessService: FitnessService) {}

  ngOnInit() {
    this.fitnessService.getWeeklyStats().subscribe(data => {
      this.stats = data;
    });
  }

  ngAfterViewInit() {
    setTimeout(() => this.initCharts(), 300);
  }

  ionViewDidEnter() {
    setTimeout(() => this.initCharts(), 100);
  }

  private initCharts() {
    if (!this.stats) return;
    this.buildCaloriesChart();
    this.buildActivityChart();
  }

  private buildCaloriesChart() {
    if (this.caloriesChart) {
      this.caloriesChart.destroy();
    }
    const ctx = this.caloriesChartRef?.nativeElement;
    if (!ctx || !this.stats) return;

    const days = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
    const cals = this.stats.dailyCalories;

    this.caloriesChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: days,
        datasets: [{
          label: 'Calorías',
          data: cals,
          backgroundColor: cals.map(v =>
            v > 0 ? 'rgba(255,84,143,0.75)' : 'rgba(255,255,255,0.05)'
          ),
          borderRadius: 8,
          borderSkipped: false,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => ctx.parsed.y ? `${ctx.parsed.y} kcal` : 'Descanso'
            }
          }
        },
        scales: {
          x: {
            grid: { color: 'rgba(255,255,255,0.04)' },
            ticks: { color: '#9999cc', font: { size: 11, weight: 'bold' }}
          },
          y: {
            grid: { color: 'rgba(255,255,255,0.04)' },
            ticks: { color: '#9999cc', font: { size: 10 } }
          }
        }
      }
    });
  }

  private buildActivityChart() {
    if (this.activityChart) {
      this.activityChart.destroy();
    }
    const ctx = this.activityChartRef?.nativeElement;
    if (!ctx || !this.stats) return;

    this.activityChart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: this.stats.activityMinutes.map(a => a.label),
        datasets: [{
          data: this.stats.activityMinutes.map(a => a.minutes),
          backgroundColor: this.stats.activityMinutes.map(a => a.color),
          borderColor: '#13132a',
          borderWidth: 3,
          hoverOffset: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: {
          legend: {
            position: 'right',
            labels: {
              color: '#9999cc',
              font: { size: 11, weight: 'bold' },
              padding: 12,
              usePointStyle: true,
              pointStyleWidth: 8
            }
          },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.label}: ${ctx.parsed} min`
            }
          }
        }
      }
    });
  }

  getPercent(current: number, target: number): number {
    return Math.min(Math.round((current / target) * 100), 100);
  }

  formatHours(minutes: number): string {
    return `${(minutes / 60).toFixed(1)}h`;
  }

  isKcal(label: string): boolean {
    return label.toLowerCase() === 'calorías';
  }
}
