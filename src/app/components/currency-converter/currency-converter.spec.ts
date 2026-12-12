import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';
import { CurrencyConverter } from './currency-converter';

describe('CurrencyConverter', () => {
  let component: CurrencyConverter;
  let fixture: ComponentFixture<CurrencyConverter>;
  let httpMock: HttpTestingController;

  const apiUrl = 'https://api.frankfurter.dev/v2';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CurrencyConverter],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);

    fixture = TestBed.createComponent(CurrencyConverter);
    component = fixture.componentInstance;

    const request = httpMock.expectOne(`${apiUrl}/rate/EUR/USD`);

    request.flush({
      date: '2026-12-11',
      base: 'EUR',
      quote: 'USD',
      rate: 1.15
    });

    await fixture.whenStable();
  });

  afterEach(() => {
    httpMock.verify();
  });

  //Initialization
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize default currency selections', () => {
    expect(component.form.controls.amount.value).toBe(1);
    expect(component.form.controls.fromCurrency.value).toBe('EUR');
    expect(component.form.controls.toCurrency.value).toBe('USD');
  });

  it('should retrieve available currencies', () => {
    expect(component.availableCurrencies.length).toBeGreaterThan(0);
  });

  it('should calculate the initial result', () => {
    expect(component.result()).toBeCloseTo(1.15, 8);
  });

  it('should have a successful exchange rate state', () => {
    expect(component.exchangeRateState().status).toBe('success');
  });

  //Reactive calculation
  it('should recalculate without requesting another exchange rate', () => {
    component.form.controls.amount.setValue(100);

    expect(component.result()).toBeCloseTo(115, 8);

    httpMock.expectNone(`${apiUrl}/rate/EUR/USD`);
  });

  it('should retrieve a new rate when the currency changes', () => {
    component.form.controls.toCurrency.setValue('RON');

    expect(component.exchangeRateState().status).toBe('loading');
    expect(component.result()).toBeNull();

    const request = httpMock.expectOne(`${apiUrl}/rate/EUR/RON`);

    request.flush({
      date: '2026-12-11',
      base: 'EUR',
      quote: 'RON',
      rate: 5.1
    });

    expect(component.exchangeRateState().status).toBe('success');
    expect(component.result()).toBeCloseTo(5.1, 8);
  });

  //Currency swapping
  it('should swap currencies and preserve the amount', () => {
    component.form.controls.amount.setValue(100);

    component.swapCurrencies();

    expect(component.form.controls.fromCurrency.value).toBe('USD');
    expect(component.form.controls.toCurrency.value).toBe('EUR');
    expect(component.form.controls.amount.value).toBe(100);

    const request = httpMock.expectOne(`${apiUrl}/rate/USD/EUR`);

    request.flush({
      date: '2026-12-11',
      base: 'USD',
      quote: 'EUR',
      rate: 0.87
    });

    expect(component.result()).toBeCloseTo(87, 8);
  });

  //Validation
  it('should convert zero correctly', () => {
    component.form.controls.amount.setValue(0);

    expect(component.result()).toBe(0);
  });

  it('should reject negative amounts', () => {
    component.form.controls.amount.setValue(-10);

    expect(component.result()).toBeNull();
    expect(component.form.invalid).toBe(true);
  });

  it('should return null for an empty amount', () => {
    component.form.controls.amount.setValue(null);

    expect(component.result()).toBeNull();
    expect(component.form.invalid).toBe(true);
  });

  it('should handle identical currencies without an HTTP request', () => {
    component.form.patchValue({
      amount: 100,
      toCurrency: 'EUR'
    });

    expect(component.result()).toBe(100);

    httpMock.expectNone(`${apiUrl}/rate/EUR/EUR`);
  });

  it('should handle numerical overflow', () => {
    component.form.controls.amount.setValue(Number.MAX_VALUE);

    expect(component.result()).toBeNull();
    expect(component.conversionError()).not.toBeNull();
  });

  //API testing
  it('should recover from an unsuccessful API request', () => {
    component.form.controls.toCurrency.setValue('GBP');

    const failedRequest = httpMock.expectOne(
      `${apiUrl}/rate/EUR/GBP`
    );

    failedRequest.flush('Service unavailable', {
      status: 503,
      statusText: 'Service Unavailable'
    });

    expect(component.exchangeRateState().status).toBe('error');
    expect(component.result()).toBeNull();

    component.form.controls.toCurrency.setValue('SEK');

    const successfulRequest = httpMock.expectOne(
      `${apiUrl}/rate/EUR/SEK`
    );

    successfulRequest.flush({
      date: '2026-12-11',
      base: 'EUR',
      quote: 'SEK',
      rate: 11
    });

    expect(component.exchangeRateState().status).toBe('success');
    expect(component.result()).toBe(11);
  });

  it('should cancel outdated exchange rate requests', () => {
    component.form.controls.toCurrency.setValue('GBP');

    const oldRequest = httpMock.expectOne(
      `${apiUrl}/rate/EUR/GBP`
    );

    component.form.controls.toCurrency.setValue('RON');

    expect(oldRequest.cancelled).toBe(true);

    const newRequest = httpMock.expectOne(
      `${apiUrl}/rate/EUR/RON`
    );

    newRequest.flush({
      date: '2026-12-11',
      base: 'EUR',
      quote: 'RON',
      rate: 5.1
    });

    expect(component.result()).toBeCloseTo(5.1, 8);
  });
});