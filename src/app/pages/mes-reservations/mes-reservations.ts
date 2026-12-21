import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Reservations } from '../../services/reservations';
import { Evenements } from '../../services/evenements';

@Component({
  selector: 'app-mes-reservations',
  imports: [DatePipe, RouterLink],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css',
})
export class MesReservations {
  private readonly reservations = inject(Reservations);
  private readonly evenements = inject(Evenements);

  // chaque réservation est jointe à son événement
  protected readonly lignes = computed(() =>
    this.reservations.mesReservations().map(r => ({
      reservation: r,
      evenement: this.evenements.trouver(r.evenementId),
    })),
  );

  annuler(id: number): void {
    this.reservations.annuler(id);
  }
}