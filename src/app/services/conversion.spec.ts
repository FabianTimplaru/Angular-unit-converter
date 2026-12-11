import { TestBed } from '@angular/core/testing';
import { Conversion } from './conversion';

describe('Conversion', () => {
  let service: Conversion;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Conversion);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // Distance unit tests
  it('should convert kilometres to metres', () => {
    const result = service.convert('distance', 1, 'km', 'm');
    expect(result).toBe(1000);
  });

  it('should convert metres to millimetres', () => {
    const result = service.convert('distance', 1, 'm', 'mm');
    expect(result).toBe(1000);
  });

  it('should convert metres to centimetres', () => {
    const result = service.convert('distance', 1, 'm', 'cm');
    expect(result).toBe(100);
  });

  it('should convert 0 km to metres', () => {
    const result = service.convert('distance', 0, 'km', 'm');
    expect(result).toBe(0);
  });

  it('should convert metres to decimetres', () => {
    const result = service.convert('distance', 1, 'm', 'dm');
    expect(result).toBe(10);
  });

  it('should convert metres to miles', () => {
    const result = service.convert('distance', 1200, 'm', 'mi');
    expect(result).toBeCloseTo(0.74564543, 8);
  });

  it('should convert miles to kilometres', () => {
    const result = service.convert('distance', 1, 'mi', 'km');
    expect(result).toBeCloseTo(1.609344, 6);
  });

  // Weight unit tests
  it('should convert pounds to kilograms', () => {
    const result = service.convert('weight', 1, 'lb', 'kg');
    expect(result).toBeCloseTo(0.45359237, 9);
  });


  it('should convert kilograms to kilograms', () => {
    const result = service.convert('weight', 25, 'kg', 'kg');
    expect(result).toBe(25);
  });

  it('should convert kilograms to grams', () => {
    const result = service.convert('weight', 1, 'kg', 'g');
    expect(result).toBe(1000);
  });

  // Volume unit tests
  it('should convert litres to millilitres', () => {
    const result = service.convert('volume', 2, 'l', 'ml');
    expect(result).toBe(2000);
  });

  it('should convert  Us gallons to litres', () => {
    const result = service.convert('volume', 1, 'US gal', 'l');
    expect(result).toBeCloseTo(3.785411784, 9);
  });

  it('should convert UK gallons to litres', () => {
    const result = service.convert('volume', 1, 'UK gal', 'l');
    expect(result).toBeCloseTo(4.54609, 5);
  });

  it('should convert cubic decimetres to litres', () => {
    const result = service.convert('volume', 1, 'dm³', 'l');
    expect(result).toBe(1);
  });

  // Error and validation tests
  it('should reject negative values', () => {
    expect(() => {
      service.convert('weight', -5, 'kg', 'g');
    }).toThrow();
  });

  it('should reject an invalid id', () => {
    expect(() => {
      service.convert('distance', 10, 'football fields', 'km');
    }).toThrow();
  });

  it('should reject an invalid value', () => {
    expect(() => {
      service.convert('distance', NaN, 'm', 'km');
    }).toThrow();
  });

  it('should reject an infinite value', () => {
    expect(() => {
      service.convert('distance', Infinity, 'm', 'km');
    }).toThrow();
  });

  it('should reject an overflowing conversion result', () => {
    expect(() => {
      service.convert('distance', Number.MAX_VALUE, 'km', 'mm');
    }).toThrow();
  });

  it('should reject conversion to an invalid value', () => {
    expect(() => {
      service.convert('distance', 10, 'm', 'invalid');
    }).toThrow();
  });

  // Conversion factor and total units tests
  it('should retrieve volume units', () => {
    const result = service.getUnits('volume');
    expect(result.length).toBe(18);
  });

  it('should get the conversion factor from km to m', () => {
    const result = service.getConversionFactor('distance', 'km', 'm');
    expect(result).toBe(1000);
  });

  it('should retrieve all the distance units', () => {
    const result = service.getUnits('distance');
    expect(result.length).toBe(10);
  });

  it('should retrieve all the weight units', () => {
    const result = service.getUnits('weight');
    expect(result.length).toBe(9);
  });

  it('should get the conversion factor from km to miles', () => {
    const result = service.getConversionFactor('distance', 'km', 'mi');
    expect(result).toBeCloseTo(0.621371192, 9);
  });


});

