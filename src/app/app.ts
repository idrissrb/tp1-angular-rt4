import { Component, signal } from '@angular/core';
import { Color } from './color/color';

type Page = 'color';

@Component({
  selector: 'app-root',
  imports: [Color],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly pages: { id: Page; label: string }[] = [
    { id: 'color', label: 'Color' },
  ];

  /** Page affichée */
  page = signal<Page>('color');
}
