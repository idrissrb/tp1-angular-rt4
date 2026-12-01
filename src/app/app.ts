import { Component, signal } from '@angular/core';
import { Color } from './color/color';
import { Ttc } from './ttc/ttc';

type Page = 'color' | 'ttc';

@Component({
  selector: 'app-root',
  imports: [Color, Ttc],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly pages: { id: Page; label: string }[] = [
    { id: 'color', label: 'Color' },
    { id: 'ttc', label: 'TTC' },
  ];

  /** Page affichée */
  page = signal<Page>('color');
}
