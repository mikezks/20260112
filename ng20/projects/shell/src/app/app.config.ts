import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideCustomElement, provideRouterDisconnect, provideZoneSharing } from '@ng20/federation';

import { routes } from './app.routes';
import { NativeFederationLoader } from './nf-loader';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes,
      withComponentInputBinding()
    ),
    provideZoneSharing(),
    provideCustomElement('app-nf-loader', NativeFederationLoader),
    provideRouterDisconnect()
  ]
};
