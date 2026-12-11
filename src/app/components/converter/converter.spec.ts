import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Converter } from './converter';

describe('Converter', () => {
  let component: Converter;
  let fixture: ComponentFixture<Converter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Converter],
    }).compileComponents();

    fixture = TestBed.createComponent(Converter);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('categoryId', 'distance');

    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should select the distance category', () => {
    expect(component.category()?.id).toBe('distance');
    expect(component.category()?.name).toBe('Distance');
  });

  it('should select the weight category', () => {
    fixture.componentRef.setInput('categoryId', 'weight');

    expect(component.category()?.name).toBe('Weight');
    expect(component.category()?.icon).toBe('scale');
  });

  it('should select the volume category', () => {
    fixture.componentRef.setInput('categoryId', 'volume');

    expect(component.category()?.name).toBe('Volume');
    expect(component.category()?.icon).toBe('science');
  });

  it('should select the currency category', () => {
    fixture.componentRef.setInput('categoryId', 'currency');

    expect(component.category()?.name).toBe('Currency');
    expect(component.category()?.icon).toBe('currency_exchange');
  });

  it('should react to category changes', () => {
    expect(component.category()?.id).toBe('distance');

    fixture.componentRef.setInput('categoryId', 'weight');
    expect(component.category()?.id).toBe('weight');

    fixture.componentRef.setInput('categoryId', 'volume');
    expect(component.category()?.id).toBe('volume');
  });
});