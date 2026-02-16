import { Component, effect, input } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-nf-loader',
  imports: [RouterOutlet],
  template: `
    <router-outlet [name]="outlet()" />
  `
})
export class NativeFederationLoader {
  protected readonly outlet = input.required<string>();
}
