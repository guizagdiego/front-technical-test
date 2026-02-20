import { TestBed } from '@angular/core/testing';
import { FundService } from './fund.service';
import { Fund } from '../models/fund.model';
import { firstValueFrom } from 'rxjs';

describe('FundService', () => {
  let service: FundService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [FundService],
    });
    service = TestBed.inject(FundService);
  });

  it('debe ser creado correctamente', () => {
    expect(service).toBeTruthy();
  });

  it('debe retornar la lista de fondos (Observable)', async () => {
    const funds: Fund[] = await firstValueFrom(service.getFunds());
    expect(Array.isArray(funds)).toBe(true);
    expect(funds.length).toBe(5);
    expect(funds[0].name).toBe('FPV_BTG_PACTUAL_RECAUDADORA');
    expect(funds[0].minimumAmount).toBe(75000);
    expect(funds[1].name).toBe('FPV_BTG_PACTUAL_ECOPETROL');
    expect(funds[1].minimumAmount).toBe(125000);
    expect(funds[2].name).toBe('DEUDAPRIVADA');
    expect(funds[2].minimumAmount).toBe(50000);
    expect(funds[3].name).toBe('FDO-ACCIONES');
    expect(funds[3].minimumAmount).toBe(250000);
    expect(funds[4].name).toBe('FPV_BTG_PACTUAL_DINAMICA');
    expect(funds[4].minimumAmount).toBe(100000);
  });

  it('todos los fondos deben tener las propiedades requeridas', async () => {
    const funds = await firstValueFrom(service.getFunds());

    funds.forEach((fund) => {
      expect(fund.id).toBeDefined();
      expect(fund.name).toBeDefined();
      expect(fund.minimumAmount).toBeGreaterThan(0);
      expect(['FPV', 'FIC'].includes(fund.category)).toBeTruthy();
    });
  });
});
