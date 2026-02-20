import { TestBed } from '@angular/core/testing';
import { StateService } from './state.service';
import { Fund } from '../models/fund.model';

describe('StateService', () => {
  let service: StateService;
  const mockFund: Fund = {
    id: 1,
    name: 'FONDO_TEST',
    minimumAmount: 100000,
    category: 'FIC',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [StateService],
    });
    service = TestBed.inject(StateService);
  });

  it('debe iniciar con el saldo inicial de 500,000', () => {
    expect(service.balance()).toBe(500000);
    expect(service.myFunds().length).toBe(0);
    expect(service.history().length).toBe(0);
  });

  describe('subscribeToFund', () => {
    it('debe descontar el saldo y agregar el fondo a la lista', () => {
      service.subscribeToFund(mockFund, 'email');

      expect(service.balance()).toBe(400000);
      expect(service.myFunds()).toContain(mockFund);
      expect(service.metodosPorFondo()[mockFund.id]).toBe('email');
    });

    it('debe registrar una transacción de tipo SUBSCRIPTION en el historial', () => {
      service.subscribeToFund(mockFund, 'sms');
      const history = service.history();

      expect(history.length).toBe(1);
      expect(history[0].type).toBe('SUBSCRIPTION');
      expect(history[0].fundName).toBe(mockFund.name);
      expect(history[0].notificationMethod).toBe('sms');
    });

    it('debe lanzar un error si el saldo es insuficiente', () => {
      const expensiveFund: Fund = { ...mockFund, minimumAmount: 600000 };

      expect(() => {
        service.subscribeToFund(expensiveFund, 'email');
      }).toThrowError('Saldo insuficiente para este fondo.');

      expect(service.balance()).toBe(500000);
    });
  });

  describe('cancelSubscription', () => {
    beforeEach(() => {
      service.subscribeToFund(mockFund, 'email');
    });

    it('debe devolver el dinero al saldo y quitar el fondo de la lista', () => {
      service.cancelSubscription(mockFund);

      expect(service.balance()).toBe(500000);
      expect(service.myFunds().length).toBe(0);
      expect(service.metodosPorFondo()[mockFund.id]).toBeUndefined();
    });

    it('debe registrar una transacción de tipo CANCELLATION', () => {
      service.cancelSubscription(mockFund);
      const history = service.history();

      expect(history.length).toBe(2);
      expect(history[0].type).toBe('CANCELLATION');
      expect(history[1].type).toBe('SUBSCRIPTION');
    });
  });
});
