export function generateId(): string {
  return Math.random().toString(36).substring(2, 10);
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr + "T00:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getDayCount(startDate: string, endDate: string): number {
  const start = new Date(startDate + "T00:00:00");
  const end = new Date(endDate + "T00:00:00");
  return Math.max(1, Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1);
}

export function getDaysUntil(dateStr: string): number {
  const target = new Date(dateStr + "T00:00:00");
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
}

export const PACKING_CATEGORIES = ["clothes", "toiletries", "electronics", "documents", "misc"] as const;

export const BUDGET_CATEGORIES = ["flight", "hotel", "food", "activities", "transport", "misc"] as const;

export const CATEGORY_LABELS: Record<string, string> = {
  clothes: "Clothes",
  toiletries: "Toiletries",
  electronics: "Electronics",
  documents: "Documents",
  misc: "Miscellaneous",
  flight: "Flights",
  hotel: "Hotels",
  food: "Food & Drink",
  activities: "Activities",
  transport: "Transport",
};
