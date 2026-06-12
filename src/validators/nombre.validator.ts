import {
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

export function minimoCaracteres(
  minimo: number
): ValidatorFn {

  return (
    control: AbstractControl
  ): ValidationErrors | null => {

    if (!control.value) {
      return null;
    }

    return control.value.length < minimo
      ? { invalidNombre: true }
      : null;
  };
}