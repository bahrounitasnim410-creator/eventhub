import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Categorie } from '../../modeles/evenement';
import { dateFuture } from '../../validateurs/date-future';

@Component({
  selector: 'app-nouvel-evenement',
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css',
})
export class NouvelEvenement {
  private readonly evenements = inject(Evenements);
  private readonly router = inject(Router);

  protected readonly form = new FormGroup({
    titre: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5), Validators.maxLength(60)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(20)],
    }),
    categorie: new FormControl<Categorie>('atelier', { nonNullable: true, validators: [Validators.required] }),
    club: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    lieu: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    date: new FormControl('', { nonNullable: true, validators: [Validators.required, dateFuture] }),
    capacite: new FormControl(20, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(5), Validators.pattern(/^\d+$/)],
    }),
    gratuit: new FormControl(true, { nonNullable: true }),
  });

  publier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const nouveau = this.evenements.ajouter({ ...v, date: new Date(v.date) });
    this.router.navigate(['/evenements', nouveau.id]);   // navigation programmatique
  }
}