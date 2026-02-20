import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FundsListComponent } from '../funds/funds-list.component';
import { StateService } from '../../core/services/state.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FundsListComponent],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  /**
   * Inyección del servicio de estado global.
   * Se utiliza para obtener el saldo total.
   */
  public state = inject(StateService);
}
