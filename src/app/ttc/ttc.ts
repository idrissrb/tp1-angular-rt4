import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-ttc',
  imports: [FormsModule],
  templateUrl: './ttc.html',
})
export class Ttc {
  // Valeurs par défaut demandées : quantité 1, prix 0, tva 18
  quantite = signal(1);
  prix = signal(0);
  tva = signal(18);

  /** Taux de remise selon le nombre de pièces */
  remise = computed(() => {
    const q = this.quantite();
    if (q > 15) return 30;
    if (q >= 10) return 20;
    return 0;
  });

  /** Prix unitaire TTC */
  prixUnitaireTtc = computed(() => this.prix() * (1 + this.tva() / 100));

  /** Total TTC avant remise */
  totalSansRemise = computed(() => this.prixUnitaireTtc() * this.quantite());

  /** Montant de la remise */
  montantRemise = computed(() => (this.totalSansRemise() * this.remise()) / 100);

  /** Total TTC à payer */
  total = computed(() => this.totalSansRemise() - this.montantRemise());
}
