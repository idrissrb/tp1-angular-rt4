import { Component, input, output } from '@angular/core';
import { Cv } from '../model/cv';
import { Item } from '../item/item';

@Component({
  selector: 'app-liste',
  imports: [Item],
  template: `
    <div class="list-group">
      @for (cv of cvs(); track cv.id) {
        <div class="list-group-item p-0">
          <app-item [cv]="cv" (selectCv)="selectCv.emit($event)" />
        </div>
      } @empty {
        <div class="list-group-item text-muted">Aucun cv</div>
      }
    </div>
  `,
})
export class Liste {
  cvs = input.required<Cv[]>();
  selectedCv = input<Cv | null>(null);
  selectCv = output<Cv>();
}
