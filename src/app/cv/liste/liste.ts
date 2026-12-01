import { Component, input, output } from '@angular/core';
import { NgClass } from '@angular/common';
import { Cv } from '../model/cv';
import { Item } from '../item/item';

@Component({
  selector: 'app-liste',
  imports: [Item, NgClass],
  template: `
    <div class="list-group">
      @for (cv of cvs(); track cv.id; let even = $even, odd = $odd) {
        <!-- Exercice 5 : couleurs permutées entre deux couleurs avec ngClass -->
        <div
          class="list-group-item p-0"
          [ngClass]="{
            'row-even': even,
            'row-odd': odd,
            'row-selected': cv.id === selectedCv()?.id
          }"
        >
          <app-item [cv]="cv" (selectCv)="selectCv.emit($event)" />
        </div>
      } @empty {
        <div class="list-group-item text-muted">Aucun cv</div>
      }
    </div>
  `,
  styles: `
    .row-even { background-color: #e9ecef; }
    .row-odd { background-color: #f8f9fa; }
    .row-selected { background-color: #cfe2ff; }
  `,
})
export class Liste {
  cvs = input.required<Cv[]>();
  selectedCv = input<Cv | null>(null);
  selectCv = output<Cv>();
}
