import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RoutineDetailPage } from './routine-detail.page';
import { RoutineDetailPageRoutingModule } from './routine-detail-routing.module';

@NgModule({
  imports: [CommonModule, IonicModule, RoutineDetailPageRoutingModule],
  declarations: [RoutineDetailPage]
})
export class RoutineDetailPageModule {}
