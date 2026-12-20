import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

export type CritereTri = 'date-asc' | 'date-desc' | 'places';

@Pipe({ name: 'triEvenements' })
export class TriEvenements implements PipeTransform {
  transform(liste: Evenement[], critere: CritereTri): Evenement[] {
    const copie = [...liste];   // on ne modifie JAMAIS le tableau d'origine
    const restantes = (e: Evenement) => e.capacite - e.placesReservees;
    switch (critere) {
      case 'date-asc':  return copie.sort((a, b) => a.date.getTime() - b.date.getTime());
      case 'date-desc': return copie.sort((a, b) => b.date.getTime() - a.date.getTime());
      case 'places':    return copie.sort((a, b) => restantes(b) - restantes(a));
    }
  }
}