import { Service } from '@angular/core';
import type { PhysicalCategoryId } from '../models/category';
import type { Unit } from '../models/unit';
import { UNITS } from '../data/units';

@Service()
export class Conversion {
    getUnits(category: PhysicalCategoryId): Unit[] {
        return UNITS[category];
    }

    convert(category: PhysicalCategoryId, value: number, fromUnitId: string, toUnitId: string): number {
        const units = this.getUnits(category);
        const fromUnit = units.find(unit => unit.id === fromUnitId);
        const toUnit = units.find(unit => unit.id === toUnitId);
        if (!fromUnit || !toUnit) {
            throw new Error(`Invalid unit id(s): ${fromUnitId}, ${toUnitId}`);
        }
        if (value < 0 || !Number.isFinite(value)) {
            throw new Error(`Invalid value: ${value}`);
        }
        const result = value * (fromUnit.factor / toUnit.factor);
        if (!Number.isFinite(result)) {
            throw new Error(`Invalid result: ${result}`);
        }
        return result;
    }

    getConversionFactor(category: PhysicalCategoryId, fromUnitId: string, toUnitId: string): number {
        return this.convert(category, 1, fromUnitId, toUnitId);
    }
}
