
import { Poste } from './poste.model';

export class PosteWrapper {
  _embedded!: { postes: Poste[] };
  _links!: { self: any; profile: any };
  page!: {
    size: number;
    totalElements: number;
    totalPages: number;
    number: number;
  };
}