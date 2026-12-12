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

  it('should retrieve available distance units', () => {
    expect(component.units().length).toBe(10);
  });

  it('should initialize default distance selections', () => {
    expect(component.form.controls.amount.value).toBe(1);
    expect(component.form.controls.fromUnitId.value).toBe('km');
    expect(component.form.controls.toUnitId.value).toBe('mi');
  });

  // Tests for reactive part
  it('should recalculate when the amount changes', () => {
    component.form.controls.amount.setValue(120);

    expect(component.result()).toBeCloseTo(74.564543, 6);
  });

  it('should recalculate when the selected units change', () => {
    component.form.patchValue({
      amount: 2,
      fromUnitId: 'km',
      toUnitId: 'm'
    });

    expect(component.result()).toBe(2000);
  });

  it('should calculate the conversion factor', () => {
    expect(component.conversionFactor())
      .toBeCloseTo(0.621371192, 9);
  });

  //Tests for swap
  it('should swap the selected conversion units', () => {
    component.swapUnits();

    expect(component.form.controls.fromUnitId.value).toBe('mi');
    expect(component.form.controls.toUnitId.value).toBe('km');
    expect(component.result()).toBeCloseTo(1.609344, 6);
  });

  it('should preserve the amount when swapping units', () => {
    component.form.controls.amount.setValue(150);

    component.swapUnits();

    expect(component.form.controls.amount.value).toBe(150);
  });

  //Validation tests
  it('should return null when the amount is empty', () => {
    component.form.controls.amount.setValue(null);

    expect(component.result()).toBeNull();
    expect(component.form.invalid).toBe(true);
  });

  it('should reject negative amounts', () => {
    component.form.controls.amount.setValue(-10);

    expect(component.result()).toBeNull();
    expect(component.form.invalid).toBe(true);
  });

  it('should convert zero correctly', () => {
    component.form.controls.amount.setValue(0);

    expect(component.result()).toBe(0);
  });

  it('should handle overflowing conversion results', () => {
    component.form.patchValue({
      amount: Number.MAX_VALUE,
      fromUnitId: 'km',
      toUnitId: 'mm'
    });

    expect(component.result()).toBeNull();
    expect(component.conversionError()).not.toBeNull();
  });

  //Category changes
  it('should initialize weight conversion defaults', async () => {
    fixture.componentRef.setInput('categoryId', 'weight');
    await fixture.whenStable();

    expect(component.units().length).toBe(9);
    expect(component.form.controls.fromUnitId.value).toBe('kg');
    expect(component.form.controls.toUnitId.value).toBe('lb');
  });

  it('should initialize volume conversion defaults', async () => {
    fixture.componentRef.setInput('categoryId', 'volume');
    await fixture.whenStable();

    expect(component.units().length).toBe(18);
    expect(component.form.controls.fromUnitId.value).toBe('l');
    expect(component.form.controls.toUnitId.value).toBe('US gal');
  });

  it('should not perform physical currency conversions', async () => {
    fixture.componentRef.setInput('categoryId', 'currency');
    await fixture.whenStable();

    expect(component.units().length).toBe(0);
    expect(component.result()).toBeNull();
    expect(component.conversionFactor()).toBeNull();
  });

  //Rendered result
  it('should display the converted result in the template', async () => {
    component.form.patchValue({
      amount: 2,
      fromUnitId: 'km',
      toUnitId: 'm'
    });

    await fixture.whenStable();

    const output = fixture.nativeElement.querySelector('output');

    expect(output.textContent).toContain('2,000');
  });
});