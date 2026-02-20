import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { StateService } from '../../core/services/state.service';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.component.html',
})
export class HistoryComponent {
  /**
   * Inyección del servicio de estado global.
   * Se utiliza para obtener el saldo total.
   */
  public state = inject(StateService);
}
