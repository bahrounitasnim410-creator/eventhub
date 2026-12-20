import { Component, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Session } from '../../services/session';

@Component({
  selector: 'app-connexion',
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css',
})
export class Connexion {
  retour = input<string>();   // ?retour=... dans l'URL

  private readonly session = inject(Session);
  private readonly router = inject(Router);

  protected readonly erreur = signal(false);

  protected readonly form = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    motDePasse: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
  });

  soumettre(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { email, motDePasse } = this.form.getRawValue();
    if (this.session.connecter(email, motDePasse)) {
      const cible = this.retour();
      this.router.navigateByUrl(cible && cible.startsWith('/') ? cible : '/evenements');
    } else {
      this.erreur.set(true);
    }
  }
}