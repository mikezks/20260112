import { CommonModule } from '@angular/common';
import { Component, Input, NgModule } from '@angular/core';

@Component({
  selector: 'app-card',
  template: `
    <div
      class="card"
      [class.card-accent-blue]="ng===12"
      [class.card-accent-orange]="ng===20"
    >
      <div class="card-head">
        <div *ngIf="title" class="card-title">{{ title }}</div>
        <div *ngIf="ng" class="card-meta">Angular {{ ng }}</div>
      </div>

      <div class="card-body">
        <ng-content></ng-content>
      </div>

      <!-- <div class="card-foot">
        <button class="btn">Aktion</button>
        <a class="link" href="#">Details</a>
      </div> -->
    </div>
  `,
  host: {
    'data-id': 'mfe-classes'
  }
})
export class Card {
  @Input() title = '';
  @Input() ng = 0;
}

@NgModule({
  declarations: [Card],
  imports: [CommonModule],
  exports: [Card]
})
export class CardModule {}
