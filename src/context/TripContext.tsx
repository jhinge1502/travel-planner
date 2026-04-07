"use client";

import { createContext, useContext, useReducer, ReactNode } from "react";
import { AppState, Trip, Activity, PackingItem, BudgetItem } from "@/types";
import { seedTrips, seedActivities, seedPackingItems, seedBudgetItems } from "@/data/seedData";
import { generateId } from "@/lib/utils";

type Action =
  | { type: "ADD_TRIP"; trip: Trip }
  | { type: "DELETE_TRIP"; tripId: string }
  | { type: "ADD_ACTIVITY"; activity: Activity }
  | { type: "DELETE_ACTIVITY"; activityId: string }
  | { type: "ADD_PACKING_ITEM"; item: PackingItem }
  | { type: "TOGGLE_PACKING_ITEM"; itemId: string }
  | { type: "DELETE_PACKING_ITEM"; itemId: string }
  | { type: "ADD_BUDGET_ITEM"; item: BudgetItem }
  | { type: "DELETE_BUDGET_ITEM"; itemId: string };

const initialState: AppState = {
  trips: seedTrips,
  activities: seedActivities,
  packingItems: seedPackingItems,
  budgetItems: seedBudgetItems,
};

function tripReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case "ADD_TRIP":
      return { ...state, trips: [...state.trips, action.trip] };
    case "DELETE_TRIP":
      return {
        ...state,
        trips: state.trips.filter((t) => t.id !== action.tripId),
        activities: state.activities.filter((a) => a.tripId !== action.tripId),
        packingItems: state.packingItems.filter((p) => p.tripId !== action.tripId),
        budgetItems: state.budgetItems.filter((b) => b.tripId !== action.tripId),
      };
    case "ADD_ACTIVITY":
      return { ...state, activities: [...state.activities, action.activity] };
    case "DELETE_ACTIVITY":
      return { ...state, activities: state.activities.filter((a) => a.id !== action.activityId) };
    case "ADD_PACKING_ITEM":
      return { ...state, packingItems: [...state.packingItems, action.item] };
    case "TOGGLE_PACKING_ITEM":
      return {
        ...state,
        packingItems: state.packingItems.map((p) =>
          p.id === action.itemId ? { ...p, packed: !p.packed } : p
        ),
      };
    case "DELETE_PACKING_ITEM":
      return { ...state, packingItems: state.packingItems.filter((p) => p.id !== action.itemId) };
    case "ADD_BUDGET_ITEM":
      return { ...state, budgetItems: [...state.budgetItems, action.item] };
    case "DELETE_BUDGET_ITEM":
      return { ...state, budgetItems: state.budgetItems.filter((b) => b.id !== action.itemId) };
    default:
      return state;
  }
}

const TripContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function TripProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(tripReducer, initialState);
  return (
    <TripContext.Provider value={{ state, dispatch }}>
      {children}
    </TripContext.Provider>
  );
}

export function useTrips() {
  const context = useContext(TripContext);
  if (!context) throw new Error("useTrips must be used within TripProvider");
  const { state, dispatch } = context;

  return {
    trips: state.trips,
    activities: state.activities,
    packingItems: state.packingItems,
    budgetItems: state.budgetItems,

    getTrip: (id: string) => state.trips.find((t) => t.id === id),

    addTrip: (data: Omit<Trip, "id" | "createdAt">) => {
      const trip: Trip = { ...data, id: generateId(), createdAt: new Date().toISOString() };
      dispatch({ type: "ADD_TRIP", trip });
      return trip.id;
    },

    deleteTrip: (tripId: string) => dispatch({ type: "DELETE_TRIP", tripId }),

    getTripActivities: (tripId: string) =>
      state.activities
        .filter((a) => a.tripId === tripId)
        .sort((a, b) => a.dayNumber - b.dayNumber || (a.time ?? "").localeCompare(b.time ?? "")),

    addActivity: (data: Omit<Activity, "id">) => {
      dispatch({ type: "ADD_ACTIVITY", activity: { ...data, id: generateId() } });
    },

    deleteActivity: (activityId: string) => dispatch({ type: "DELETE_ACTIVITY", activityId }),

    getTripPackingItems: (tripId: string) =>
      state.packingItems.filter((p) => p.tripId === tripId),

    addPackingItem: (data: Omit<PackingItem, "id" | "packed">) => {
      dispatch({ type: "ADD_PACKING_ITEM", item: { ...data, id: generateId(), packed: false } });
    },

    togglePackingItem: (itemId: string) => dispatch({ type: "TOGGLE_PACKING_ITEM", itemId }),

    deletePackingItem: (itemId: string) => dispatch({ type: "DELETE_PACKING_ITEM", itemId }),

    getTripBudgetItems: (tripId: string) =>
      state.budgetItems.filter((b) => b.tripId === tripId),

    addBudgetItem: (data: Omit<BudgetItem, "id">) => {
      dispatch({ type: "ADD_BUDGET_ITEM", item: { ...data, id: generateId() } });
    },

    deleteBudgetItem: (itemId: string) => dispatch({ type: "DELETE_BUDGET_ITEM", itemId }),
  };
}
