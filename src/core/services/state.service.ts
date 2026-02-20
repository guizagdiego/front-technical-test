import { computed, Injectable, signal } from '@angular/core';
import { Fund } from '../models/fund.model';
import { Transaction } from '../models/transaction.model';

@Injectable({ providedIn: 'root' })
export class StateService {
  // Saldo inicial disponible
  private _balance = signal<number>(500000);
  // Lista de fondos en los que el usuario está suscrito
  private _myFunds = signal<Fund[]>([]);
  // Historial de movimientos
  private _history = signal<Transaction[]>([]);

  // Exponemos versiones 'computed' (solo lectura) para que los componentes no puedan alterar el estado directamente
  balance = computed(() => this._balance());
  myFunds = computed(() => this._myFunds());
  history = computed(() => this._history());

  // Diccionario para rastrear el método de notificación elegido por cada fondo
  metodosPorFondo = signal<{ [key: number]: string }>({});

  /**
   * Procesa la suscripción a un nuevo fondo.
   * Valida saldo, descuenta el monto y registra la transacción.
   */
  subscribeToFund(fund: Fund, method: 'email' | 'sms') {
    if (this._balance() < fund.minimumAmount) {
      throw new Error('Saldo insuficiente para este fondo.');
    }

    // Actualización de estado
    this._balance.update((b) => b - fund.minimumAmount);
    this._myFunds.update((list) => [...list, fund]);
    this.metodosPorFondo.update((m) => ({ ...m, [fund.id]: method }));

    // Generación del registro en el historial
    const newTx: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      fundName: fund.name,
      amount: fund.minimumAmount,
      type: 'SUBSCRIPTION',
      date: new Date(),
      notificationMethod: method,
    };

    // Agregamos la transacción al inicio del historial para que sea la primera en verse.
    this._history.update((h) => [newTx, ...h]);
  }

  /**
   * Cancela una suscripción activa.
   * Reintegra el dinero al saldo y registra la cancelación en el historial.
   */
  cancelSubscription(fund: Fund) {
    // Reversión de la transacción
    const metodoOriginal = this.metodosPorFondo()[fund.id];
    this._balance.update((b) => b + fund.minimumAmount);
    this._myFunds.update((list) => list.filter((f) => f.id !== fund.id));

    // Creación de la transacción de cancelación
    const cancelTx: Transaction = {
      id: Math.random().toString(36).substring(2, 9),
      fundName: fund.name,
      amount: fund.minimumAmount,
      type: 'CANCELLATION',
      date: new Date(),
      notificationMethod: metodoOriginal as 'email' | 'sms',
    };

    // Actualización del historial.
    this._history.update((h) => [cancelTx, ...h]);
    this.metodosPorFondo.update((m) => {
      const copy = { ...m };
      delete copy[fund.id];
      return copy;
    });
  }
}
