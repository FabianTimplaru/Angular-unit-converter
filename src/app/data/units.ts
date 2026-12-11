import { WEIGHT_UNITS } from "./weight";
import { DISTANCE_UNITS } from "./distance";
import { VOLUME_UNITS } from "./volume";
import type { CategoryId } from "../models/category";
import type { Unit } from "../models/unit";

export const UNITS: Record<Exclude<CategoryId, 'currency'>, Unit[]> = {
    distance: DISTANCE_UNITS,
    weight: WEIGHT_UNITS,
    volume: VOLUME_UNITS
};