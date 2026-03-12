import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RoutinesPage } from './routines.page';
import { RoutinesPageRoutingModule } from './routines-routing.module';

@NgModule({
  imports: [CommonModule, IonicModule, RoutinesPageRoutingModule],
  declarations: [RoutinesPage]
})
export class RoutinesPageModule {}
