import { Component, inject, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Card } from './card';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Card
  ],
  template: `
    <app-card
      title="Lean Shell"
      [ng]="20"
    >
      <router-outlet />
    </app-card>
  `
})
export class App {
  private readonly router = inject(Router);
  protected readonly title = signal('shell');

  constructor() {
    setTimeout(() => this.router.navigate(['.', { outlets: {
      'mfe-assignments': ['assignments']
    }}]));
  }
}
