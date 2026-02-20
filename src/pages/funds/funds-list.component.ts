import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AlertComponent } from '../../shared/components/alert/alert.component';
import { FundService } from '../../core/services/fund.service';
import { StateService } from '../../core/services/state.service';
import { Fund } from '../../core/models/fund.model';

@Component({
  selector: 'app-funds-list',
  standalone: true,
  imports: [CommonModule, AlertComponent],
  templateUrl: './funds-list.component.html',
})
export class FundsListComponent {
  // Servicios inyectados para obtener fondos y manejar el estado global.
  private fundService = inject(FundService);
  public state = inject(StateService);

  // Variables de control para la interfaz
  selectedMethods: { [key: number]: 'email' | 'sms' } = {};
  availableFunds: Fund[] = [];
  showAlertSaldo: boolean = false;
  titleSuccess!: string;
  fundToCancel: Fund | null = null;

  // Configuración inicial del objeto de alerta
  alert = {
    title: '',
    message: '',
    typeAlert: 'info' as 'success' | 'error' | 'info',
  };

  ngOnInit(): void {
    this.fundService.getFunds().subscribe((data) => (this.availableFunds = data));
  }

  // Verifica si el usuario ya está suscrito a un fondo específico.
  isSubscribed(id: number) {
    return this.state.myFunds().some((f) => f.id === id);
  }

  // Maneja el proceso de suscripción a un fondo.
  handleSubscribe(fund: Fund) {
    const method = this.selectedMethods[fund.id];

    // Validación: Si el saldo es menor al monto mínimo, muestra alerta de error
    if (this.state.balance() < fund.minimumAmount) {
      this.alert = {
        title: '¡Error en la suscripción!',
        message: `'El monto mínimo para este fondo supera tu saldo actual.'`,
        typeAlert: 'error',
      };
      this.showAlertSaldo = true;
      return;
    }

    // Si hay un método seleccionado (Email/SMS), intenta realizar la suscripción
    if (method) {
      try {
        this.state.subscribeToFund(fund, method);
        delete this.selectedMethods[fund.id];
        this.alert = {
          title: '¡Transacción Exitosa!',
          message: `Te has suscrito correctamente a ${fund.name.replace('_', ' ')}.`,
          typeAlert: 'success',
        };
        this.showAlertSaldo = true;
      } catch (e: any) {
        this.showAlertSaldo = true;
      }
    }
  }

  // Prepara la cancelación de un fondo mostrando un mensaje de confirmación
  handleCancel(fund: Fund) {
    this.fundToCancel = fund;
    this.alert = {
      title: 'Confirmar Cancelación',
      message: `¿Estás seguro de que deseas retirar tu suscripción del fondo <strong>${fund.name.replace('_', ' ')}</strong>? El monto se reintegrará a tu saldo disponible.`,
      typeAlert: 'info',
    };
    this.showAlertSaldo = true;
  }

  // Ejecuta la cancelación definitiva después de que el usuario confirma en el modal
  confirmCancelAction() {
    if (this.fundToCancel) {
      this.state.cancelSubscription(this.fundToCancel);

      this.fundToCancel = null;
      this.showAlertSaldo = false;
    }
  }
}
