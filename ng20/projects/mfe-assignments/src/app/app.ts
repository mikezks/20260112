import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Card } from './card';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Card
  ],
  template: `
    <app-card
      title="Assignments"
      [ng]="20"
    />
  `
})
export class App {
  protected readonly title = signal('mfe-assignments');
}
