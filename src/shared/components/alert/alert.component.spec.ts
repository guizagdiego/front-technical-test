import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AlertComponent } from './alert.component';
import { By } from '@angular/platform-browser';

describe('AlertComponent', () => {
  let component: AlertComponent;
  let fixture: ComponentFixture<AlertComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlertComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AlertComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('title', 'Test Title');
    fixture.componentRef.setInput('subtitle', 'Test Subtitle');
    fixture.componentRef.setInput('typeAlert', 'info');

    fixture.detectChanges();
  });

  it('debe crear el componente', () => {
    expect(component).toBeTruthy();
  });

  it('debe mostrar el título y el mensaje correctamente cuando el subtítulo es texto', () => {
    const testTitle = 'Transacción Exitosa';
    const testSubtitle = 'Su operación se ha completado.';

    fixture.componentRef.setInput('title', testTitle);
    fixture.componentRef.setInput('subtitle', testSubtitle);
    fixture.detectChanges();

    const titleElement = fixture.debugElement.query(By.css('h3')).nativeElement;
    const subtitleElement = fixture.debugElement.query(By.css('p')).nativeElement;

    expect(titleElement.textContent).toContain(testTitle);
    expect(subtitleElement.textContent).toContain(testSubtitle);
  });

  it('debe aplicar la clase de color correcta para tipo "error"', () => {
    fixture.componentRef.setInput('typeAlert', 'error');
    fixture.detectChanges();

    const modalContent = fixture.debugElement.query(By.css('.bg-white')).nativeElement;
    const colorSidebar = modalContent.children[0];

    expect(colorSidebar.classList).toContain('bg-red-600');
  });

  it('no debe mostrar el botón de cancelar si showCancel es false', () => {
    fixture.componentRef.setInput('showCancel', false);
    fixture.detectChanges();
    const cancelBtn = fixture.debugElement.query(By.css('.text-slate-400'));

    expect(cancelBtn).toBeNull();
  });

  it('debe renderizar una lista cuando el subtítulo es un Array', () => {
    const listSubtitle = ['Punto 1', 'Punto 2'];
    fixture.componentRef.setInput('subtitle', listSubtitle);
    fixture.detectChanges();

    const listItems = fixture.debugElement.queryAll(By.css('li'));
    expect(listItems.length).toBe(2);
    expect(listItems[0].nativeElement.textContent).toContain('Punto 1');
  });
});
