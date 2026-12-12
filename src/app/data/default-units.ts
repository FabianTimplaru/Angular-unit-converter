import type { PhysicalCategoryId } from "../models/category";

export const DEFAULT_UNITS: Record<PhysicalCategoryId, { from: string; to: string; }> = {
    distance: { from: "km", to: "mi" },
    weight: { from: "kg", to: "lb" },
    volume: { from: "l", to: "US gal" }
};