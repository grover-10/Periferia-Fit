import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RoutineDetailPage } from './routine-detail.page';

const routes: Routes = [
  { path: '', component: RoutineDetailPage }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RoutineDetailPageRoutingModule {}
