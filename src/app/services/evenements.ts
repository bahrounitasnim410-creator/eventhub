import { Injectable, signal } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { EVENEMENTS } from '../donnees/evenements';

@Injectable({ providedIn: 'root' })
export class Evenements {
  private readonly _evenements = signal<Evenement[]>(EVENEMENTS);
  readonly evenements = this._evenements.asReadonly();

  trouver(id: number): Evenement | undefined {
    return this._evenements().find(e => e.id === id);
  }

  ajouter(e: Omit<Evenement, 'id' | 'placesReservees'>): Evenement {
    const nouveau: Evenement = {
      ...e,
      id: this.prochainId(),
      placesReservees: 0,
    };
    this._evenements.update(liste => [...liste, nouveau]);
    return nouveau;
  }

  reserverPlaces(id: number, nb: number) {
    this._evenements.update(liste =>
      liste.map(e => (e.id === id ? { ...e, placesReservees: e.placesReservees + nb } : e)),
    );
  }

  libererPlaces(id: number, nb: number) {
    this._evenements.update(liste =>
      liste.map(e => (e.id === id ? { ...e, placesReservees: e.placesReservees - nb } : e)),
    );
  }

  private prochainId(): number {
    return Math.max(0, ...this._evenements().map(e => e.id)) + 1;
  }
}