import { LocationStrategy } from '@angular/common';
import { NgModule, Injector } from '@angular/core';
import { createCustomElement } from '@angular/elements';
import { Router } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NoopLocationStrategy } from './shared/router';
import { CardModule } from './card';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    CardModule
  ],
  providers: [
    {
      provide: LocationStrategy,
      useClass: NoopLocationStrategy
    }
  ]
})
export class AppModule {
  constructor(
    private injector: Injector,
    private router: Router
  ) {
    router.initialNavigation()
  }

  ngDoBootstrap() {
    const ce = createCustomElement(AppComponent, {injector: this.injector});
    customElements.define('ng12-shell', ce);
  }
}
