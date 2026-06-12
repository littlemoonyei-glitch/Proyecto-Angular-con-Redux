import {
  Component,
  EventEmitter,
  Output
} from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { CommonModule } from '@angular/common';
import { minimoCaracteres } from '../../validators/nombre.validator';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './formulario.component.html'
})
export class FormularioComponent {

  @Output()
  agregar = new EventEmitter<any>();

  form: FormGroup;

  constructor(
    private fb: FormBuilder
  ) {

    this.form = this.fb.group({

      nombre: [
        '',
        [
          Validators.required,
          minimoCaracteres(5)
        ]
      ],

      descripcion: [
        '',
        Validators.required
      ]

    });
  }

  guardar() {

    if (this.form.invalid) {
      return;
    }

    this.agregar.emit(
      this.form.value
    );

    this.form.reset();
  }
}