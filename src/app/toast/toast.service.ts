import { Service, signal } from '@angular/core';

export interface ToastMessage {
  id: number;
  text: string;
  type: 'success' | 'warning' | 'danger' | 'info';
}

/** Petit service de toast basé sur un signal (singleton fourni à la racine) */
@Service()
export class ToastService {
  readonly #toasts = signal<ToastMessage[]>([]);
  readonly toasts = this.#toasts.asReadonly();
  #nextId = 0;

  show(text: string, type: ToastMessage['type'] = 'info', duration = 4000) {
    const toast: ToastMessage = { id: this.#nextId++, text, type };
    this.#toasts.update((toasts) => [...toasts, toast]);
    setTimeout(() => this.close(toast.id), duration);
  }

  close(id: number) {
    this.#toasts.update((toasts) => toasts.filter((t) => t.id !== id));
  }
}
