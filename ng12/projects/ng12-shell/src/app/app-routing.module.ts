import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/module-federation';

declare global {
  var loadMfRemote: Function;
}

const loadMfRemote = globalThis.loadMfRemote;

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'classes'
  },
  {
    path: 'classes',
    loadChildren: () => loadMfRemote('mfeclasses/classes')
      .then(esm => esm.default)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
