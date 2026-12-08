import type { Unit } from "../models/unit";

export const WEIGHT_UNITS: Unit[] = [
    { id: "mg", name: "Milligram", symbol: "mg", factor: 0.000001 },
    { id: "g", name: "Gram", symbol: "g", factor: 0.001 },
    { id: "kg", name: "Kilogram", symbol: "kg", factor: 1 },
    { id: "t", name: "Tonne", symbol: "t", factor: 1000 },
    { id: "oz", name: "Ounce", symbol: "oz", factor: 0.028349523125 },
    { id: "lb", name: "Pound", symbol: "lb", factor: 0.45359237 },
    { id: "st", name: "Stone", symbol: "st", factor: 6.35029318 },
    { id: "US ton", name: "US short ton", symbol: "US ton", factor: 907.18474 },
    { id: "UK ton", name: "UK long ton", symbol: "UK ton", factor: 1016.0469088 }
];
