import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss']
})
export class HomePage {

  constructor(private router: Router) {}

  goToRoutines() {
    this.router.navigate(['/routines']);
  }

  goToActivity() {
    this.router.navigate(['/activity']);
  }

  goToStats() {
    this.router.navigate(['/stats']);
  }
}
