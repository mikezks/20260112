import { loadRemoteModule as loadNfRemote } from '@angular-architects/native-federation';
import { DOCUMENT } from '@angular/common';
import { Component, inject, ElementRef, input, effect,untracked } from '@angular/core';
import { MultiVersionConfig } from './multi-version.model';

declare global {
  var loadMfRemote: Function;
}

const loadMfRemote = globalThis.loadMfRemote;

@Component({
  selector: 'app-multi-version-wrapper',
  standalone: true,
  template: ''
})
export class MultiVersionWrapper {
  private elmentRef = inject(ElementRef);
  private doc = inject(DOCUMENT);
  config = input.required<MultiVersionConfig>();

  constructor() {
    effect(async () => {
      const {
        exposedModule,
        remoteName,
        elementName,
        type
      } = this.config();

      untracked(async () => {
        await type === 'mf'
          ? loadMfRemote([remoteName, exposedModule].join('/'))
          : loadNfRemote(remoteName, exposedModule);
        this.elmentRef.nativeElement.appendChild(
          this.doc.createElement(elementName)
        );
      });
    })
  }
}
