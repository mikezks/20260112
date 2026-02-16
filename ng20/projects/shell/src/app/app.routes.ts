import { Routes } from '@angular/router';
import { loadRemoteModule as loadNfRemote } from '@angular-architects/native-federation';
import { loadMultiVersionMfe } from '@ng20/federation';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'ng12shell'
  },
  {
    path: 'ng12shell',
    loadChildren: () => loadMultiVersionMfe(
      'ng12shell',
      'bootstrap',
      'ng12-shell',
      'mf'
    )
  },
  {
    path: 'assignments',
    loadChildren: () => loadNfRemote(
      'mfe-assigments',
      './assignments'
    ),
    outlet: 'mfe-assignments'  
  }
];
