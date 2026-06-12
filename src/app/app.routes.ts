import { Routes } from '@angular/router';
import { ListaComponent } from './components/lista/lista.component';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'lista',
    pathMatch: 'full'
  },

  {
    path: 'lista',
    component: ListaComponent
  }

];