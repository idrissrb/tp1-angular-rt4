import { Component, signal } from '@angular/core';
import { Color } from './color/color';
import { Ttc } from './ttc/ttc';
import { CvComponent } from './cv/cv/cv';

type Page = 'color' | 'ttc' | 'cv';

@Component({
  selector: 'app-root',
  imports: [Color, Ttc, CvComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly pages: { id: Page; label: string }[] = [
    { id: 'cv', label: 'Cv' },
    { id: 'color', label: 'Color' },
    { id: 'ttc', label: 'TTC' },
  ];

  /** Page affichée */
  page = signal<Page>('cv');
}
