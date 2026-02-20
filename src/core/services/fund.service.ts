import { Injectable } from '@angular/core';
import { of, Observable } from 'rxjs';
import { Fund } from '../models/fund.model';

@Injectable({ providedIn: 'root' })
export class FundService {
  // Listado de fondos disponibles (Mock de datos)
  private funds: Fund[] = [
    { id: 1, name: 'FPV_PACTUAL_RECAUDADORA', minimumAmount: 75000, category: 'FPV' },
    { id: 2, name: 'FPV_PACTUAL_ECOPETROL', minimumAmount: 125000, category: 'FPV' },
    { id: 3, name: 'DEUDAPRIVADA', minimumAmount: 50000, category: 'FIC' },
    { id: 4, name: 'FDO-ACCIONES', minimumAmount: 250000, category: 'FIC' },
    { id: 5, name: 'FPV_PACTUAL_DINAMICA', minimumAmount: 100000, category: 'FPV' },
  ];

  /**
   * Retorna el listado de fondos como un flujo de datos (Observable).
   */
  getFunds(): Observable<Fund[]> {
    return of(this.funds);
  }
}
