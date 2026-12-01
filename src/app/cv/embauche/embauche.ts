import { Component, inject } from '@angular/core';
import { EmbaucheService } from '../services/embauche.service';
import { Item } from '../item/item';

@Component({
  selector: 'app-embauche',
  imports: [Item],
  template: `
    <!-- La liste des embauchés n'apparait que lorsqu'il y a au moins une embauche -->
    @if (embauchees().length) {
      <h5 class="mt-4">Personnes embauchées ({{ embauchees().length }})</h5>
      <div class="list-group">
        @for (cv of embauchees(); track cv.id) {
          <div class="list-group-item p-0">
            <app-item [cv]="cv" />
          </div>
        }
      </div>
    }
  `,
})
export class Embauche {
  private embaucheService = inject(EmbaucheService);
  embauchees = this.embaucheService.getEmbauchees();
}
