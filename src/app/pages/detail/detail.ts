import { Component, computed, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenements } from '../../services/evenements';
import { Reservations } from '../../services/reservations';
import { BadgeCategorie } from '../../composants/badge-categorie/badge-categorie';
import { EtatPlaces } from '../../pipes/etat-places';

@Component({
  selector: 'app-detail',
  imports: [DatePipe, RouterLink, BadgeCategorie, EtatPlaces],
  templateUrl: './detail.html',
  styleUrl: './detail.css',
})
export class Detail {
  id = input.required<string>();   // vient de l'URL grâce à withComponentInputBinding()

  private readonly service = inject(Evenements);
  private readonly reservations = inject(Reservations);

  protected readonly evenement = computed(() => this.service.trouver(Number(this.id())));
  protected readonly restantes = computed(() => {
    const e = this.evenement();
    return e ? e.capacite - e.placesReservees : 0;
  });
  protected readonly taux = computed(() => {
    const e = this.evenement();
    return e ? Math.round((e.placesReservees / e.capacite) * 100) : 0;
  });
  protected readonly termine = computed(() => {
    const e = this.evenement();
    return !!e && e.date.getTime() < Date.now();
  });
  protected readonly dejaInscrit = computed(() => this.reservations.dejaReserve(Number(this.id())));
}