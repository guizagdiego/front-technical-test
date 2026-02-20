import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FundService } from '../../core/services/fund.service';
import { StateService } from '../../core/services/state.service';
import { of } from 'rxjs';
import { Fund } from '../../core/models/fund.model';
import { CurrencyPipe } from '@angular/common';
import { FundsListComponent } from './funds-list.component';

describe('FundListComponent', () => {
  let component: FundsListComponent;
  let fixture: ComponentFixture<FundsListComponent>;
  let stateService: StateService;

  const fundServiceMock = {
    getFunds: () => of([{ id: 1, name: 'FONDO_A', minimumAmount: 100000, category: 'FIC' }]),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FundsListComponent, CurrencyPipe],
      providers: [{ provide: FundService, useValue: fundServiceMock }, StateService],
    }).compileComponents();

    fixture = TestBed.createComponent(FundsListComponent);
    component = fixture.componentInstance;
    stateService = TestBed.inject(StateService);
    fixture.detectChanges();
  });

  it('debe cargar los fondos al iniciar (ngOnInit)', () => {
    expect(component.availableFunds.length).toBeGreaterThan(0);
    expect(component.availableFunds[0].name).toBe('FONDO_A');
  });

  it('debe mostrar alerta de error si el saldo es insuficiente', () => {
    const expensiveFund: Fund = { id: 2, name: 'CARO', minimumAmount: 999999, category: 'FIC' };
    component.handleSubscribe(expensiveFund);

    expect(component.showAlertSaldo).toBe(true);
    expect(component.alert.typeAlert).toBe('error');
    expect(component.alert.title).toContain('Error');
  });

  it('debe suscribirse exitosamente si hay saldo y método seleccionado', () => {
    const fund: Fund = { id: 1, name: 'FONDO_A', minimumAmount: 100000, category: 'FIC' };
    component.selectedMethods[fund.id] = 'email';
    component.handleSubscribe(fund);

    expect(component.showAlertSaldo).toBe(true);
    expect(component.alert.typeAlert).toBe('success');
    expect(component.selectedMethods[fund.id]).toBeUndefined();
  });

  it('debe preparar la cancelación y mostrar el modal de confirmación', () => {
    const fund: Fund = { id: 1, name: 'FONDO_A', minimumAmount: 100000, category: 'FIC' };

    component.handleCancel(fund);

    expect(component.fundToCancel).toEqual(fund);
    expect(component.showAlertSaldo).toBe(true);
    expect(component.alert.typeAlert).toBe('info');
  });
});
