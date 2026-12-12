import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';
import { Currency } from './currencies';
import { CURRENCIES } from '../data/currencies';

describe('Currency', () => {
  let service: Currency;
  let httpMock: HttpTestingController;

  const apiUrl = 'https://api.frankfurter.dev/v2';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(Currency);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should retrieve available currencies', () => {
    expect(service.getCurrencies()).toEqual(CURRENCIES);
  });

  it('should convert an amount using the exchange rate', () => {
    expect(service.convert(100, 1.15)).toBeCloseTo(115, 8);
  });

  it('should convert zero correctly', () => {
    expect(service.convert(0, 1.15)).toBe(0);
  });

  it('should reject negative amounts', () => {
    expect(() => service.convert(-100, 1.15)).toThrow();
  });

  it('should reject non-finite amounts', () => {
    expect(() => service.convert(Infinity, 1.15)).toThrow();
    expect(() => service.convert(NaN, 1.15)).toThrow();
  });

  it('should reject invalid exchange rates', () => {
    expect(() => service.convert(100, 0)).toThrow();
    expect(() => service.convert(100, -1)).toThrow();
    expect(() => service.convert(100, NaN)).toThrow();
    expect(() => service.convert(100, Infinity)).toThrow();
  });

  it('should reject overflowing conversion results', () => {
    expect(() => service.convert(Number.MAX_VALUE, 2)).toThrow();
  });

  //Http testing
  it('should retrieve an exchange rate from the API', () => {
    const mockResponse = {
      date: '2026-12-11',
      base: 'EUR',
      quote: 'USD',
      rate: 1.15
    };

    let receivedRate;

    service.getExchangeRate('EUR', 'USD').subscribe(rate => {
      receivedRate = rate;
    });

    const request = httpMock.expectOne(`${apiUrl}/rate/EUR/USD`);

    expect(request.request.method).toBe('GET');

    request.flush(mockResponse);

    expect(receivedRate).toEqual(mockResponse);
  });

  //Identical and invalid currencies testing
  it('should convert identical currencies without an HTTP request', () => {
    service.getExchangeRate('EUR', 'EUR').subscribe(rate => {
      expect(rate).toEqual({
        date: null,
        base: 'EUR',
        quote: 'EUR',
        rate: 1
      });
    });

    httpMock.expectNone(`${apiUrl}/rate/EUR/EUR`);
  });

  it('should reject invalid currency codes', () => {
    let receivedError: Error | undefined;

    service.getExchangeRate('INVALID', 'USD').subscribe({
      error: error => receivedError = error
    });

    expect(receivedError?.message).toContain('Invalid currency code');
    httpMock.expectNone(`${apiUrl}/rate/INVALID/USD`);
  });

  //API testing
  it('should reject an invalid exchange rate response', () => {
    let receivedError: Error | undefined;

    service.getExchangeRate('EUR', 'USD').subscribe({
      error: error => receivedError = error
    });

    const request = httpMock.expectOne(`${apiUrl}/rate/EUR/USD`);

    request.flush({
      date: '2026-12-11',
      base: 'EUR',
      quote: 'USD',
      rate: -1
    });

    expect(receivedError?.message).toBe('Invalid exchange rate received');
  });

  it('should reject an unexpected currency pair', () => {
    let receivedError: Error | undefined;

    service.getExchangeRate('EUR', 'USD').subscribe({
      error: error => receivedError = error
    });

    const request = httpMock.expectOne(`${apiUrl}/rate/EUR/USD`);

    request.flush({
      date: '2026-12-11',
      base: 'EUR',
      quote: 'GBP',
      rate: 1.15
    });

    expect(receivedError?.message).toBe('Unexpected currency pair received');
  });

  it('should reject an invalid exchange rate date', () => {
    let receivedError: Error | undefined;

    service.getExchangeRate('EUR', 'USD').subscribe({
      error: error => receivedError = error
    });

    const request = httpMock.expectOne(`${apiUrl}/rate/EUR/USD`);

    request.flush({
      date: 'invalid-date',
      base: 'EUR',
      quote: 'USD',
      rate: 1.15
    });

    expect(receivedError?.message).toBe('Invalid exchange rate date received');
  });

  it('should propagate HTTP errors', () => {
    let receivedError: unknown;

    service.getExchangeRate('EUR', 'USD').subscribe({
      error: error => receivedError = error
    });

    const request = httpMock.expectOne(`${apiUrl}/rate/EUR/USD`);

    request.flush('Service unavailable', {
      status: 503,
      statusText: 'Service Unavailable'
    });

    expect(receivedError).toBeTruthy();
  });
});