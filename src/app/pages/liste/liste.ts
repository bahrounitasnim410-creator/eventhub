import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Evenements } from '../../services/evenements';
import { Evenement } from '../../modeles/evenement';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FiltreEvenements } from '../../pipes/filtre-evenements';
import { TriEvenements, CritereTri } from '../../pipes/tri-evenements';

@Component({
  selector: 'app-liste',
  imports: [FormsModule, CarteEvenement, FiltreEvenements, TriEvenements],
  templateUrl: './liste.html',
  styleUrl: './liste.css',
})
export class Liste {
  protected readonly evenements = inject(Evenements).evenements;

  protected readonly recherche = signal('');
  protected readonly categorie = signal('');
  protected readonly tri = signal<CritereTri>('date-asc');
  protected readonly favoris = signal<number[]>([]);

  ajouterFavori(e: Evenement): void {
    if (!this.favoris().includes(e.id)) {
      this.favoris.update(f => [...f, e.id]);
    }
  }
}