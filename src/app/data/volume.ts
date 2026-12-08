import type { Unit } from "../models/unit";

export const VOLUME_UNITS: Unit[] = [
    { id: "ml", name: "Millilitre", symbol: "ml", factor: 0.001 },
    { id: "cl", name: "Centilitre", symbol: "cl", factor: 0.01 },
    { id: "dl", name: "Decilitre", symbol: "dl", factor: 0.1 },
    { id: "l", name: "Litre", symbol: "l", factor: 1 },
    { id: "cm³", name: "Cubic Centimetre", symbol: "cm³", factor: 0.001 },
    { id: "dm³", name: "Cubic Decimetre", symbol: "dm³", factor: 1 },
    { id: "m³", name: "Cubic Metre", symbol: "m³", factor: 1000 },
    { id: "US gal", name: "US Gallon", symbol: "US gal", factor: 3.785411784 },
    { id: "UK gal", name: "UK Gallon", symbol: "UK gal", factor: 4.54609 },
    { id: "US fl oz", name: "US Fluid Ounce", symbol: "US fl oz", factor: 0.0295735295625 },
    { id: "UK fl oz", name: "UK Fluid Ounce", symbol: "UK fl oz", factor: 0.0284130625 },
    { id: "US cup", name: "US Cup", symbol: "US cup", factor: 0.2365882365 },
    { id: "UK cup", name: "UK Cup", symbol: "UK cup", factor: 0.284130625 },
    { id: "US pt", name: "US Pint", symbol: "US pt", factor: 0.473176473 },
    { id: "UK pt", name: "UK Pint", symbol: "UK pt", factor: 0.56826125 },
    { id: "US qt", name: "US Quart", symbol: "US qt", factor: 0.946352946 },
    { id: "tbsp", name: "US Tablespoon", symbol: "tbsp", factor: 0.01478676478125 },
    { id: "tsp", name: "US Teaspoon", symbol: "tsp", factor: 0.00492892159375 }
];