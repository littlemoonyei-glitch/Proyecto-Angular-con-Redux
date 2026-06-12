import {
  createAction,
  props
} from '@ngrx/store';

export const agregarItem =
  createAction(
    '[Items] Agregar',
    props<any>()
  );

export const eliminarItem =
  createAction(
    '[Items] Eliminar',
    props<{ id:number }>()
  );

export const votoPositivo =
  createAction(
    '[Items] Positivo',
    props<{ id:number }>()
  );

export const votoNegativo =
  createAction(
    '[Items] Negativo',
    props<{ id:number }>()
  );