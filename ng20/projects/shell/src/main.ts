import { initFederation as initNativeFederation } from '@angular-architects/native-federation';
import { createInstance as initModuleFederation } from '@module-federation/enhanced/runtime';
import { getShared } from './app/shared/federation-helpers';

declare global {
  var loadMfRemote: Function;
}

(async () => {
  await initNativeFederation('federation.manifest.json');
  const shared = getShared();
  const mf = initModuleFederation({
    name: 'shell',
    remotes: [
      {
        name: 'ng12shell',
        entry: 'http://localhost:4302/remoteEntry.js',
      },
      {
        name: 'mfeclasses',
        entry: 'http://localhost:4303/remoteEntry.js',
      },
    ],
    // Delegate shared libs from Native Federation
    // shared,
  });

  globalThis.loadMfRemote = mf.loadRemote.bind(mf);

  await import('./bootstrap');
})();
