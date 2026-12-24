import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export const nomComplet: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const mots = String(control.value ?? '').trim().split(/\s+/).filter(Boolean);
  return mots.length >= 2 ? null : { nomComplet: true };
};