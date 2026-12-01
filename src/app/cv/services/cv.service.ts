import { Service, signal } from '@angular/core';
import { Cv } from '../model/cv';

/** Gère les Cvs : pour le moment c'est lui qui contient la liste des cvs */
@Service()
export class CvService {
  readonly #cvs = signal<Cv[]>([
    new Cv(1, 'Ben Salah', 'Amine', 24, '11223344', 'Développeur Angular', ''),
    new Cv(2, 'Trabelsi', 'Sarra', 27, '22334455', 'Designer UI/UX', ''),
    new Cv(3, 'Gharbi', 'Youssef', 31, '33445566', 'DevOps', ''),
    new Cv(4, 'Mansour', 'Ines', 29, '44556677', 'Data Analyst', ''),
    new Cv(5, 'Jaziri', 'Mehdi', 35, '55667788', 'Chef de projet', ''),
  ]);

  /** Retourne la liste des cvs */
  getCvs() {
    return this.#cvs.asReadonly();
  }
}
