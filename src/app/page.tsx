"use client";

import Link from "next/link";
import { Plane, MapPin, DollarSign, Plus } from "lucide-react";
import { useTrips } from "@/context/TripContext";
import TripCard from "@/components/TripCard";
import StatCard from "@/components/StatCard";
import EmptyState from "@/components/EmptyState";
import { formatCurrency } from "@/lib/utils";

export default function Home() {
  const { trips, budgetItems } = useTrips();

  const totalBudget = trips.reduce((sum, t) => sum + (t.budget ?? 0), 0);
  const totalSpent = budgetItems.reduce((sum, b) => sum + b.amount, 0);
  const destinations = new Set(trips.map((t) => t.destination)).size;

  if (trips.length === 0) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <EmptyState
          icon={Plane}
          title="No trips yet"
          description="Start planning your next adventure! Create your first trip to get started."
        >
          <Link
            href="/new-trip"
            className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            <Plus className="w-5 h-5" />
            Create Your First Trip
          </Link>
        </EmptyState>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">Your Trips</h1>
        <p className="text-slate-500">Plan, organize, and track your adventures.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <StatCard icon={Plane} label="Total Trips" value={trips.length} />
        <StatCard icon={MapPin} label="Destinations" value={destinations} />
        <StatCard
          icon={DollarSign}
          label="Total Spent"
          value={`${formatCurrency(totalSpent)} / ${formatCurrency(totalBudget)}`}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {trips.map((trip) => (
          <TripCard key={trip.id} trip={trip} />
        ))}
      </div>
    </div>
  );
}
