import { Component, signal } from '@angular/core';
import { Color } from './color/color';
import { Ttc } from './ttc/ttc';
import { CvComponent } from './cv/cv/cv';
import { MiniWord } from './mini-word/mini-word';

type Page = 'color' | 'ttc' | 'cv' | 'mini-word';

@Component({
  selector: 'app-root',
  imports: [Color, Ttc, CvComponent, MiniWord],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly pages: { id: Page; label: string }[] = [
    { id: 'cv', label: 'Cv' },
    { id: 'color', label: 'Color' },
    { id: 'ttc', label: 'TTC' },
    { id: 'mini-word', label: 'Mini word' },
  ];

  /** Page affichée */
  page = signal<Page>('cv');
}
