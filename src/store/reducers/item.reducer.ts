import {
  createReducer,
  on
} from '@ngrx/store';

import {
  agregarItem,
  eliminarItem,
  votoPositivo,
  votoNegativo
} from '../actions/item.actions';

export const estadoInicial = [];

export const itemReducer =
createReducer(

  estadoInicial,

  on(
    agregarItem,
    (state, { item }) => [

      ...state,

      {
        id: Date.now(),
        nombre: item.nombre,
        descripcion: item.descripcion,
        votos: 0
      }
    ]
  ),

  on(
    eliminarItem,
    (state, { id }) =>
      state.filter(
        x => x.id !== id
      )
  ),

  on(
    votoPositivo,
    (state, { id }) =>
      state.map(item =>
        item.id === id
          ? {
              ...item,
              votos:
                item.votos + 1
            }
          : item
      )
  ),

  on(
    votoNegativo,
    (state, { id }) =>
      state.map(item =>
        item.id === id
          ? {
              ...item,
              votos:
                item.votos - 1
            }
          : item
      )
  )

);