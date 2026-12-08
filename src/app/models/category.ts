export type CategoryId = "distance" | "weight" | "volume" | "currency";

export interface Category {
    id: CategoryId;
    name: string;
    icon: string;
}