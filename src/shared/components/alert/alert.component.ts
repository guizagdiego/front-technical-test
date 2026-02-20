import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-alert',
  templateUrl: './alert.component.html',
  imports: [CommonModule],
})
export class AlertComponent {
  @Input() title: string = '';
  @Input() subtitle: any = '';
  @Input() message: string = '';
  @Input() typeAlert: 'success' | 'error' | 'info' = 'info';

  @Input() btnCancelText: string = 'Cancelar';
  @Input() btnAcceptText: string = 'Aceptar';
  @Input() showCancel: boolean = true;

  @Output() onAccept = new EventEmitter<void>();
  @Output() onCancel = new EventEmitter<void>();

  /**
   * Determina el icono a mostrar depende la necesidad de la alerta
   */
  get icon(): string {
    const icons = {
      success: 'check_circle',
      error: 'dangerous',
      info: 'info',
    };
    return icons[this.typeAlert] || icons.info;
  }

  /**
   * Retorna la clase de color de Tailwind correspondiente.
   */
  get colorClass(): string {
    const colors = {
      success: 'bg-green-600',
      error: 'bg-red-600',
      info: 'bg-indigo-600',
    };
    return colors[this.typeAlert];
  }

  /**
   * Utilidad para verificar si el contenido del subtítulo es una lista,
   */
  isArray(val: any): boolean {
    return Array.isArray(val);
  }
}
