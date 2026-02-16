import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <app-card
      title="Classes"
      [ng]="12"
    >
      <app-nf-loader outlet="mfe-assignments"></app-nf-loader>
    </app-card>
  `
})
export class ClassesComponent {
}
