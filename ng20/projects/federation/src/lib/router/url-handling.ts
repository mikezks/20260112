import { EnvironmentProviders, inject, Injectable, Injector, makeEnvironmentProviders, signal } from "@angular/core";
import { ActivatedRoute, createUrlTreeFromSnapshot, Router, UrlHandlingStrategy, UrlSerializer, UrlTree } from "@angular/router";
import { MfeKey } from "./router.provider";
import { DOCUMENT, LocationStrategy } from "@angular/common";

@Injectable()
export class MultiRouterHandlingStrategy implements UrlHandlingStrategy {
  private serializer = inject(UrlSerializer);
  private mfeKey = inject(MfeKey);
  private doc = inject(DOCUMENT);
  
  shouldProcessUrl(url: UrlTree): boolean {
    const [, mfeKeyUrl, ...urlSegments] = this.serializer.serialize(url).split('/');
    const isLocalNav = this.mfeKey() ===  mfeKeyUrl;

    if (!isLocalNav) {
      this.doc.dispatchEvent(new CustomEvent(
        'deep-linking-event',
        { detail: {
          route: this.serializer.serialize(url)
        }}
      ));
    }

    return isLocalNav;    
  }

  extract(url: UrlTree): UrlTree {
    return url;
  }
  
  merge(newUrlPart: UrlTree, rawUrl: UrlTree): UrlTree {
    return newUrlPart;
  }
}

export function provideDeeplinkingSender(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: UrlHandlingStrategy,
      useClass: MultiRouterHandlingStrategy
    },
  ]);
}