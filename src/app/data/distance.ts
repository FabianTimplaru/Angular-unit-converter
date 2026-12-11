import type { Unit } from "../models/unit";

export const DISTANCE_UNITS: Unit[] = [
    { id: "mm", name: "Millimetre", symbol: "mm", factor: 0.001 },
    { id: "cm", name: "Centimetre", symbol: "cm", factor: 0.01 },
    { id: "dm", name: "Decimetre", symbol: "dm", factor: 0.1 },
    { id: "m", name: "Metre", symbol: "m", factor: 1 },
    { id: "km", name: "Kilometre", symbol: "km", factor: 1000 },
    { id: "in", name: "Inch", symbol: "in", factor: 0.0254 },
    { id: "ft", name: "Foot", symbol: "ft", factor: 0.3048 },
    { id: "yd", name: "Yard", symbol: "yd", factor: 0.9144 },
    { id: "mi", name: "Mile", symbol: "mi", factor: 1609.344 },
    { id: "nmi", name: "Nautical Mile", symbol: "nmi", factor: 1852 }
];