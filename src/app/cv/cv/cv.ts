import { Component, signal } from '@angular/core';
import { Cv } from '../model/cv';
import { Liste } from '../liste/liste';
import { Detail } from '../detail/detail';

/**
 * Composant "intelligent" de la feature Cv.
 * Il détient l'état partagé entre la liste et le détail : le cv sélectionné.
 * Liste -> (output selectCv) -> Cv -> (input cv) -> Detail
 */
@Component({
  selector: 'app-cv',
  imports: [Liste, Detail],
  template: `
    <h3>Exercices 3 et 5 : CvTech</h3>
    <div class="row g-3">
      <div class="col-md-6">
        <app-liste [cvs]="cvs()" [selectedCv]="selectedCv()" (selectCv)="onSelectCv($event)" />
      </div>
      <div class="col-md-6">
        @if (selectedCv(); as cv) {
          <app-detail [cv]="cv" />
        } @else {
          <p class="text-muted">Cliquez sur un cv pour afficher ses détails.</p>
        }
      </div>
    </div>
  `,
})
export class CvComponent {
  cvs = signal<Cv[]>([
    new Cv(1, 'Ben Salah', 'Amine', 24, '11223344', 'Développeur Angular', ''),
    new Cv(2, 'Trabelsi', 'Sarra', 27, '22334455', 'Designer UI/UX', ''),
    new Cv(3, 'Gharbi', 'Youssef', 31, '33445566', 'DevOps', ''),
    new Cv(4, 'Mansour', 'Ines', 29, '44556677', 'Data Analyst', ''),
    new Cv(5, 'Jaziri', 'Mehdi', 35, '55667788', 'Chef de projet', ''),
  ]);
  selectedCv = signal<Cv | null>(null);

  onSelectCv(cv: Cv) {
    this.selectedCv.set(cv);
  }
}
