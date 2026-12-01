import { Component, inject } from '@angular/core';
import { ToastService } from './toast.service';

@Component({
  selector: 'app-toast',
  template: `
    <div class="toast-container position-fixed top-0 end-0 p-3">
      @for (toast of toastService.toasts(); track toast.id) {
        <div class="toast show align-items-center border-0 text-bg-{{ toast.type }}" role="alert">
          <div class="d-flex">
            <div class="toast-body">{{ toast.text }}</div>
            <button
              type="button"
              class="btn-close btn-close-white me-2 m-auto"
              aria-label="Fermer"
              (click)="toastService.close(toast.id)"
            ></button>
          </div>
        </div>
      }
    </div>
  `,
})
export class Toast {
  toastService = inject(ToastService);
}
