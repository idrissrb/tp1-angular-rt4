import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-color',
  templateUrl: './color.html',
  styleUrl: './color.css',
})
export class Color {
  /** Couleur par défaut du div */
  readonly defaultColor = 'lightblue';

  /** Etat : la couleur courante du div */
  color = signal(this.defaultColor);

  changeColor(newColor: string) {
    this.color.set(newColor);
  }

  reset(input: HTMLInputElement) {
    this.color.set(this.defaultColor);
    input.value = '';
  }
}
