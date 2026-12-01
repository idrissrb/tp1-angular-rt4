import { Component } from '@angular/core';
import { Rainbow } from './rainbow';

@Component({
  selector: 'app-rainbow-demo',
  imports: [Rainbow],
  template: `
    <h3>Exercice 6 : Simulateur d'écriture arc-en-ciel</h3>
    <p class="text-muted">Tapez du texte : la couleur change à chaque lettre.</p>
    <input appRainbow type="text" class="form-control rainbow mb-3" placeholder="Écrivez ici..." />
    <textarea appRainbow class="form-control rainbow mb-3" rows="3" placeholder="Ça marche aussi dans un textarea"></textarea>

    <!-- La directive ne s'applique pas ici : le sélecteur ne matche que input et textarea -->
    <div appRainbow class="border p-2">
      Ce div porte l'attribut appRainbow mais la directive ne s'y instancie pas.
    </div>
  `,
  styles: `
    .rainbow {
      border-width: 3px;
    }
  `,
})
export class RainbowDemo {}
