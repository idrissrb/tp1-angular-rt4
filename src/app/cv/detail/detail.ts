import { Component, input } from '@angular/core';
import { Cv } from '../model/cv';

@Component({
  selector: 'app-detail',
  template: `
    <div class="card text-center">
      <div class="card-body">
        <img
          class="rounded-circle mb-3 avatar"
          [src]="cv().path || 'images/cv.svg'"
          [alt]="cv().firstname"
        />
        <h5 class="card-title">{{ cv().firstname }} {{ cv().name }}</h5>
        <h6 class="card-subtitle mb-3 text-muted">{{ cv().job }}</h6>
        <ul class="list-group list-group-flush text-start">
          <li class="list-group-item">Id : {{ cv().id }}</li>
          <li class="list-group-item">Age : {{ cv().age }} ans</li>
          <li class="list-group-item">Cin : {{ cv().cin }}</li>
        </ul>
      </div>
    </div>
  `,
  styles: `
    .avatar { width: 100px; height: 100px; object-fit: cover; }
  `,
})
export class Detail {
  cv = input.required<Cv>();
}
