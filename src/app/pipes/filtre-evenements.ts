import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';

@Pipe({ name: 'filtreEvenements' })
export class FiltreEvenements implements PipeTransform {
  transform(liste: Evenement[], texte: string, categorie: string): Evenement[] {
    const t = texte.trim().toLowerCase();
    return liste.filter(e =>
      (!t || e.titre.toLowerCase().includes(t) || e.club.toLowerCase().includes(t)) &&
      (!categorie || e.categorie === categorie));
  }
}