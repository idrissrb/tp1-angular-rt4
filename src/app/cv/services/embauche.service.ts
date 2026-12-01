import { inject, Service, signal } from '@angular/core';
import { Cv } from '../model/cv';
import { ToastService } from '../../toast/toast.service';

/** Gère les embauches */
@Service()
export class EmbaucheService {
  private toastService = inject(ToastService);

  /** Au-delà de ce nombre d'embauches, le budget est dépassé */
  readonly budgetMax = 3;

  readonly #embauchees = signal<Cv[]>([]);

  /** Retourne la liste des cvs embauchés */
  getEmbauchees() {
    return this.#embauchees.asReadonly();
  }

  /**
   * Embauche un cv s'il ne l'est pas déjà.
   * Si le nombre d'embauchés dépasse le budget, un toast alerte le recruteur.
   */
  embaucher(cv: Cv): boolean {
    if (this.#embauchees().some((c) => c.id === cv.id)) {
      this.toastService.show(`${cv.firstname} ${cv.name} est déjà embauché(e)`, 'warning');
      return false;
    }
    this.#embauchees.update((cvs) => [...cvs, cv]);
    this.toastService.show(`${cv.firstname} ${cv.name} a été embauché(e)`, 'success');

    if (this.#embauchees().length > this.budgetMax) {
      this.toastService.show(
        `Attention : budget dépassé ! ${this.#embauchees().length} personnes embauchées (max ${this.budgetMax}).`,
        'danger',
        6000,
      );
    }
    return true;
  }
}
