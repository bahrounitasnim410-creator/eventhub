import { Injectable, computed, inject, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
import { Session } from './session';

@Injectable({ providedIn: 'root' })
export class Reservations {
  private readonly session = inject(Session);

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
}