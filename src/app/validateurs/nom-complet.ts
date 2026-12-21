import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

// Au moins deux mots (prénom + nom)
export const nomComplet: ValidatorFn = (control: AbstractControl): ValidationErrors | null => {
  const mots = String(control.value ?? '').trim().split(/\s+/).filter(Boolean);
  return mots.length >= 2 ? null : { nomComplet: true };
};