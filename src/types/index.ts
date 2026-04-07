export interface Trip {
  id: string;
  name: string;
  destination: string;
  startDate: string;
  endDate: string;
  coverImage?: string;
  budget?: number;
  createdAt: string;
}

export interface Activity {
  id: string;
  tripId: string;
  dayNumber: number;
  title: string;
  time?: string;
  notes?: string;
}

export interface PackingItem {
  id: string;
  tripId: string;
  name: string;
  category: PackingCategory;
  packed: boolean;
}

export type PackingCategory = "clothes" | "toiletries" | "electronics" | "documents" | "misc";

export interface BudgetItem {
  id: string;
  tripId: string;
  description: string;
  amount: number;
  category: BudgetCategory;
}

export type BudgetCategory = "flight" | "hotel" | "food" | "activities" | "transport" | "misc";

export interface AppState {
  trips: Trip[];
  activities: Activity[];
  packingItems: PackingItem[];
  budgetItems: BudgetItem[];
}
