import { loadRemoteModule } from "@angular-architects/native-federation";
import { UrlMatcher, UrlSegment, defaultUrlMatcher, Route } from "@angular/router";
import { mfeConfig } from "./mfe.config";
import { fullMatchFirstSegment } from "../router/route-segment-matcher";
import { loadMultiVersionMfe } from "../multi-version-loader/multi-version.routing";


export function matchSegment(segment: string): UrlMatcher {
  return (segments: UrlSegment[], group, route) =>
    mfeConfig()[segment].integrationMode === 'single'
      ? defaultUrlMatcher(segments, group, { path: segment })
      : fullMatchFirstSegment(segment)(segments, group, route);
}

export function loadMfe(remoteName: string) {
  return () => mfeConfig()[remoteName].integrationMode === 'single'
    ? loadRemoteModule(remoteName, './routes')
    : loadMultiVersionMfe(
      remoteName + '-multi',
      './bootstrap',
      'mfe-' + remoteName,
      'nf'
    );
}

export function integrateMfe(mfeName: string): Route {
  return {
    matcher: matchSegment(mfeName),
    loadChildren: loadMfe(mfeName)
  };
}
