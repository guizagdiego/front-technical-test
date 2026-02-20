import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HistoryComponent } from './history.component';
import { StateService } from '../../core/services/state.service';
import { By } from '@angular/platform-browser';
import { CurrencyPipe, DatePipe } from '@angular/common';

describe('HistoryComponent', () => {
  let component: HistoryComponent;
  let fixture: ComponentFixture<HistoryComponent>;
  let stateService: StateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HistoryComponent, CurrencyPipe, DatePipe],
      providers: [StateService],
    }).compileComponents();

    fixture = TestBed.createComponent(HistoryComponent);
    component = fixture.componentInstance;
    stateService = TestBed.inject(StateService);
    fixture.detectChanges();
  });

  it('debe crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debe mostrar el mensaje de "estado vacío" cuando no hay transacciones', () => {
    const emptyMessage = fixture.debugElement.query(By.css('td[colspan="6"]'));

    expect(emptyMessage).toBeTruthy();
    expect(emptyMessage.nativeElement.textContent).toContain('Aún no has realizado suscripciones');
  });

  it('debe renderizar una fila por cada transacción en el historial', () => {
    const mockFund = { id: 1, name: 'FONDO_PRUEBA', minimumAmount: 50000, category: 'FIC' };
    stateService.subscribeToFund(mockFund as any, 'email');

    fixture.detectChanges();

    const rows = fixture.debugElement.queryAll(By.css('tbody tr'));

    expect(rows.length).toBe(1);
    expect(rows[0].nativeElement.textContent).toContain('FONDO PRUEBA');
  });

  it('debe aplicar las clases de color correctas según el tipo de transacción', () => {
    stateService.subscribeToFund(
      { id: 1, name: 'FONDO_1', minimumAmount: 100, category: 'FIC' } as any,
      'sms',
    );
    fixture.detectChanges();

    const badge = fixture.debugElement.query(By.css('.rounded-full')).nativeElement;
    expect(badge.classList).toContain('bg-green-100');
    expect(badge.textContent.trim()).toBe('Suscripción');
  });

  it('debe mostrar el símbolo "-" para suscripciones y "+" para cancelaciones', () => {
    const fund = { id: 1, name: 'FONDO_A', minimumAmount: 50000, category: 'FIC' };
    stateService.subscribeToFund(fund as any, 'email');
    stateService.cancelSubscription(fund as any);
    fixture.detectChanges();
    const amounts = fixture.debugElement.queryAll(By.css('.font-mono.font-bold'));

    expect(amounts[0].nativeElement.textContent).toContain('+');
    expect(amounts[1].nativeElement.textContent).toContain('-');
  });
});
