import { WEIGHT_UNITS } from "./weight";
import { DISTANCE_UNITS } from "./distance";
import { VOLUME_UNITS } from "./volume";
import type { CategoryId, PhysicalCategoryId } from "../models/category";
import type { Unit } from "../models/unit";

export const UNITS: Record<PhysicalCategoryId, Unit[]> = {
    distance: DISTANCE_UNITS,
    weight: WEIGHT_UNITS,
    volume: VOLUME_UNITS
};