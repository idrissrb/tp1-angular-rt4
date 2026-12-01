import { Directive, signal } from '@angular/core';

/**
 * Directive arc-en-ciel : à chaque keyup, la couleur du texte et de la bordure
 * de l'élément hôte change aléatoirement.
 * Le sélecteur limite la directive aux balises où elle a du sens (input et textarea) :
 * appliquée ailleurs (ex. <div appRainbow>), elle ne s'instancie pas.
 */
@Directive({
  selector: 'input[appRainbow], textarea[appRainbow]',
  host: {
    '[style.color]': 'color()',
    '[style.borderColor]': 'color()',
    '(keyup)': 'changeColor()',
  },
})
export class Rainbow {
  private readonly colors = [
    'red', 'orange', 'gold', 'green', 'blue', 'indigo', 'violet',
    'deeppink', 'teal', 'crimson',
  ];

  color = signal('black');

  /** Retourne aléatoirement une des couleurs du tableau */
  private getRandomColor(): string {
    return this.colors[Math.floor(Math.random() * this.colors.length)];
  }

  changeColor() {
    this.color.set(this.getRandomColor());
  }
}
