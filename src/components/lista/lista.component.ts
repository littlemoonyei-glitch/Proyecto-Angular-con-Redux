import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Store } from '@ngrx/store';

import { FormularioComponent }
from '../formulario/formulario.component';

import {
  agregarItem,
  eliminarItem,
  votoPositivo,
  votoNegativo
}
from '../../store/actions/item.actions';

@Component({
  selector: 'app-lista',
  standalone: true,
  imports: [
    CommonModule,
    FormularioComponent
  ],
  templateUrl: './lista.component.html'
})
export class ListaComponent {

  items: any[] = [];

  constructor(
    private store: Store
  ) {}

  agregar(data: any) {

    this.store.dispatch(
      agregarItem({ item: data })
    );
  }

  eliminar(id: number) {

    this.store.dispatch(
      eliminarItem({ id })
    );
  }

  positivo(id: number) {

    this.store.dispatch(
      votoPositivo({ id })
    );
  }

  negativo(id: number) {

    this.store.dispatch(
      votoNegativo({ id })
    );
  }
}