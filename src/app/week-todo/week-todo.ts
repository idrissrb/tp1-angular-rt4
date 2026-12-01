import { Component } from '@angular/core';
import { TodoComponent } from '../todo/todo';

@Component({
  selector: 'app-week-todo',
  imports: [TodoComponent],
  template: `
    <h3>Exercice 8 : Week Todo</h3>
    <div class="row g-3">
      @for (day of days; track day) {
        <div class="col">
          <!-- Chaque app-todo a sa propre instance de TodoService (providers du composant) -->
          <app-todo [title]="day" />
        </div>
      }
    </div>
  `,
})
export class WeekTodo {
  readonly days = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
}
