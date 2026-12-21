import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { Session } from '../../services/session';
import { nomComplet } from '../../validateurs/nom-complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';

@Component({
  selector: 'app-reservation',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css',
})
export class Reservation implements OnInit {
  id = input.required<string>();

  private readonly evenements = inject(Evenements);
  private readonly reservations = inject(Reservations);
  private readonly session = inject(Session);

  protected readonly evenement = computed(() => this.evenements.trouver(Number(this.id())));
  protected readonly restantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });
  protected readonly termine = computed(() => {
    const e = this.evenement();
    return !!e && e.date.getTime() < Date.now();
  });
  protected readonly dejaInscrit = computed(() => this.reservations.dejaReserve(Number(this.id())));
  protected readonly confirme = signal(false);

  protected readonly form = new FormGroup({
    nom: new FormControl(this.session.utilisateur()?.nom ?? '', {
      nonNullable: true, validators: [Validators.required, nomComplet],
    }),
    telephone: new FormControl('', {
      nonNullable: true, validators: [Validators.required, Validators.pattern(/^\d{8}$/)],
    }),
    nbPlaces: new FormControl(1, {
      nonNullable: true, validators: [Validators.required, Validators.min(1), Validators.max(4)],
    }),
    reglement: new FormControl(false, { nonNullable: true, validators: [Validators.requiredTrue] }),
  });

  ngOnInit(): void {
    
    const nb = this.form.controls.nbPlaces;
    nb.addValidators(placesDisponibles(this.restantes()));
    nb.updateValueAndValidity();
  }

  soumettre(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { nbPlaces, telephone } = this.form.getRawValue();
    this.reservations.reserver(Number(this.id()), nbPlaces, telephone);
    this.confirme.set(true);
  }
}