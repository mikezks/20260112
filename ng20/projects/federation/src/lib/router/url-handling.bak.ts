import { EnvironmentProviders, inject, Injectable, makeEnvironmentProviders, signal } from "@angular/core";
import { UrlHandlingStrategy, UrlSerializer, UrlTree } from "@angular/router";
import { MfeKey } from "./router.provider";

@Injectable()
export class MultiRouterHandlingStrategy implements UrlHandlingStrategy {
  private serializer = inject(UrlSerializer);
  private mfeKey = inject(MfeKey);
  
  shouldProcessUrl(url: UrlTree): boolean {
    const [, mfeKey, ...urlSegments] = this.serializer.serialize(url).split('/');
    console.log(this.mfeKey(), mfeKey);

    return true;
  }

  extract(url: UrlTree): UrlTree {
    return url;
  }

  merge(newUrlPart: UrlTree, rawUrl: UrlTree): UrlTree {
    return newUrlPart;
  }
}

/* export function provideDeeplinking(): EnvironmentProviders {
  return makeEnvironmentProviders([
    {
      provide: UrlHandlingStrategy,
      useClass: MultiRouterHandlingStrategy
    },
  ]);
} */