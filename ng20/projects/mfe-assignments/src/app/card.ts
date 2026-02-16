import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  template: `
    <div
      class="card"
      [class.card-accent-blue]="ng()===12"
      [class.card-accent-orange]="ng()===20"
    >
      <div class="card-head">
        <div class="card-title">{{ title() || 'No title' }}</div>
        @if (ng()) {
          <div class="card-meta">Angular {{ ng() }}</div>
        }
      </div>

      <div class="card-body">
        <ng-content />
      </div>

      <!-- <div class="card-foot">
        <button class="btn">Aktion</button>
        <a class="link" href="#">Details</a>
      </div> -->
    </div>
  `,
  host: {
    'data-id': 'mfe-assignments'
  }
})
export class Card {
  readonly title = input('');
  readonly ng = input(0);
}
