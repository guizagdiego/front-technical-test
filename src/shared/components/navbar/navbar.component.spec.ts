import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavbarComponent } from './navbar.component';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StateService } from '../../../core/services/state.service';

describe('NavbarComponent', () => {
  let component: NavbarComponent;
  let fixture: ComponentFixture<NavbarComponent>;
  let stateService: StateService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarComponent, CommonModule],
      providers: [StateService, provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(NavbarComponent);
    component = fixture.componentInstance;
    stateService = TestBed.inject(StateService);
    fixture.detectChanges();
  });

  it('debe crearse correctamente', () => {
    expect(component).toBeTruthy();
  });

  it('debe mostrar el saldo formateado correctamente desde el StateService', () => {
    fixture.detectChanges();

    const allElements = fixture.debugElement.queryAll(By.css('p, span, div'));
    const balanceElement = allElements.find((el) => el.nativeElement.textContent.includes('$'));

    expect(balanceElement).toBeTruthy();
    const text = balanceElement?.nativeElement.textContent;
    expect(text).toContain('$');
  });
});
