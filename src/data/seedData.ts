import { Trip, Activity, PackingItem, BudgetItem } from "@/types";

export const seedTrips: Trip[] = [
  {
    id: "tokyo-2026",
    name: "Tokyo Adventure",
    destination: "Tokyo, Japan",
    startDate: "2026-05-15",
    endDate: "2026-05-22",
    coverImage: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80",
    budget: 3000,
    createdAt: "2026-04-01T10:00:00Z",
  },
];

export const seedActivities: Activity[] = [
  { id: "a1", tripId: "tokyo-2026", dayNumber: 1, title: "Arrive at Narita Airport", time: "14:00", notes: "Take Narita Express to Shinjuku" },
  { id: "a2", tripId: "tokyo-2026", dayNumber: 1, title: "Check in to hotel", time: "17:00" },
  { id: "a3", tripId: "tokyo-2026", dayNumber: 1, title: "Dinner in Shinjuku", time: "19:00", notes: "Try ramen at Fuunji" },
  { id: "a4", tripId: "tokyo-2026", dayNumber: 2, title: "Senso-ji Temple", time: "09:00", notes: "Asakusa area, go early to avoid crowds" },
  { id: "a5", tripId: "tokyo-2026", dayNumber: 2, title: "Tokyo Skytree", time: "13:00" },
  { id: "a6", tripId: "tokyo-2026", dayNumber: 3, title: "Tsukiji Outer Market", time: "08:00", notes: "Fresh sushi breakfast" },
  { id: "a7", tripId: "tokyo-2026", dayNumber: 3, title: "TeamLab Borderless", time: "15:00" },
];

export const seedPackingItems: PackingItem[] = [
  { id: "p1", tripId: "tokyo-2026", name: "Passport", category: "documents", packed: true },
  { id: "p2", tripId: "tokyo-2026", name: "Travel insurance docs", category: "documents", packed: false },
  { id: "p3", tripId: "tokyo-2026", name: "T-shirts (5)", category: "clothes", packed: false },
  { id: "p4", tripId: "tokyo-2026", name: "Walking shoes", category: "clothes", packed: true },
  { id: "p5", tripId: "tokyo-2026", name: "Rain jacket", category: "clothes", packed: false },
  { id: "p6", tripId: "tokyo-2026", name: "Phone charger", category: "electronics", packed: true },
  { id: "p7", tripId: "tokyo-2026", name: "Power adapter (Type A)", category: "electronics", packed: false },
  { id: "p8", tripId: "tokyo-2026", name: "Toothbrush", category: "toiletries", packed: false },
  { id: "p9", tripId: "tokyo-2026", name: "Sunscreen", category: "toiletries", packed: false },
];

export const seedBudgetItems: BudgetItem[] = [
  { id: "b1", tripId: "tokyo-2026", description: "Round-trip flights", amount: 850, category: "flight" },
  { id: "b2", tripId: "tokyo-2026", description: "Hotel (7 nights)", amount: 980, category: "hotel" },
  { id: "b3", tripId: "tokyo-2026", description: "Narita Express", amount: 30, category: "transport" },
  { id: "b4", tripId: "tokyo-2026", description: "TeamLab tickets", amount: 40, category: "activities" },
];
