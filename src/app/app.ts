import { Component, signal } from '@angular/core';
import { Color } from './color/color';
import { Ttc } from './ttc/ttc';
import { CvComponent } from './cv/cv/cv';
import { MiniWord } from './mini-word/mini-word';
import { RainbowDemo } from './rainbow/rainbow-demo';
import { TodoComponent } from './todo/todo';
import { WeekTodo } from './week-todo/week-todo';
import { Toast } from './toast/toast';

type Page = 'color' | 'ttc' | 'cv' | 'mini-word' | 'rainbow' | 'todo' | 'week-todo';

@Component({
  selector: 'app-root',
  imports: [Color, Ttc, CvComponent, MiniWord, RainbowDemo, TodoComponent, WeekTodo, Toast],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly pages: { id: Page; label: string }[] = [
    { id: 'cv', label: 'Cv' },
    { id: 'color', label: 'Color' },
    { id: 'ttc', label: 'TTC' },
    { id: 'mini-word', label: 'Mini word' },
    { id: 'rainbow', label: 'Rainbow' },
    { id: 'todo', label: 'Todo' },
    { id: 'week-todo', label: 'Week Todo' },
  ];

  /** Page affichée */
  page = signal<Page>('cv');
}
