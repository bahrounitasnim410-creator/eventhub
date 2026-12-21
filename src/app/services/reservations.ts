import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Session } from './session';
import { Evenements } from './evenements';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly session = inject(Session);
  private readonly evenements = inject(Evenements);

  private readonly _reservations = signal<Reservation[]>([]);
  readonly reservations = this._reservations.asReadonly();

  readonly mesReservations = computed(() => {
    const user = this.session.utilisateur();
    return user ? this._reservations().filter(r => r.email === user.email) : [];
  });

  readonly nombre = computed(() => this.mesReservations().length);

  dejaReserve(evenementId: number): boolean {
    return this.mesReservations().some(r => r.evenementId === evenementId);
  }

  reserver(evenementId: number, nbPlaces: number, telephone: string): void {
    const user = this.session.utilisateur();
    if (!user) return;
    const id = Math.max(0, ...this._reservations().map(r => r.id)) + 1;
    const reservation: Reservation = {
      id, evenementId, email: user.email, nbPlaces, telephone, dateReservation: new Date(),
    };
    this._reservations.update(liste => [...liste, reservation]);
    this.evenements.reserverPlaces(evenementId, nbPlaces);
  }

  annuler(id: number): void {
    const reservation = this._reservations().find(r => r.id === id);
    if (!reservation) return;
    this._reservations.update(liste => liste.filter(r => r.id !== id));
    this.evenements.libererPlaces(reservation.evenementId, reservation.nbPlaces);
  }
}