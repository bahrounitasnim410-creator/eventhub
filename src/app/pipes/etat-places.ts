import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'etatPlaces' })
export class EtatPlaces implements PipeTransform {
  transform(restantes: number, seuil = 5): string {
    if (restantes <= 0) return 'Complet';
    if (restantes === 1) return 'Dernière place !';
    if (restantes <= seuil) return `Plus que ${restantes} places`;
    return `${restantes} places disponibles`;
  }
}