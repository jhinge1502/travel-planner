"use client";

import { use } from "react";
import { useTrips } from "@/context/TripContext";
import { formatDate, formatCurrency, getDayCount, getDaysUntil } from "@/lib/utils";
import { MapPin, Calendar, DollarSign, CalendarDays, PackageCheck, Trash2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function TripOverviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const { getTrip, getTripActivities, getTripPackingItems, getTripBudgetItems, deleteTrip } = useTrips();
  const trip = getTrip(id);

  if (!trip) return null;

  const activities = getTripActivities(id);
  const packingItems = getTripPackingItems(id);
  const budgetItems = getTripBudgetItems(id);
  const dayCount = getDayCount(trip.startDate, trip.endDate);
  const daysUntil = getDaysUntil(trip.startDate);
  const packedCount = packingItems.filter((p) => p.packed).length;
  const totalSpent = budgetItems.reduce((sum, b) => sum + b.amount, 0);

  function handleDelete() {
    if (confirm("Delete this trip and all its data?")) {
      deleteTrip(id);
      router.push("/");
    }
  }

  return (
    <div>
      {trip.coverImage && (
        <div className="h-48 sm:h-64 rounded-xl overflow-hidden mb-6">
          <img src={trip.coverImage} alt={trip.destination} className="w-full h-full object-cover" />
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 mb-1">{trip.name}</h1>
          <div className="flex items-center gap-4 text-slate-500">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              {trip.destination}
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatDate(trip.startDate)} - {formatDate(trip.endDate)}
            </span>
          </div>
          {daysUntil > 0 && (
            <p className="text-teal-600 font-medium mt-2">{daysUntil} days until departure</p>
          )}
        </div>
        <button
          onClick={handleDelete}
          className="inline-flex items-center gap-1.5 text-red-400 hover:text-red-600 text-sm transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          Delete trip
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <SummaryCard label="Duration" value={`${dayCount} days`} />
        <SummaryCard label="Activities" value={activities.length} />
        <SummaryCard label="Packed" value={`${packedCount}/${packingItems.length}`} />
        <SummaryCard
          label="Budget"
          value={trip.budget ? `${formatCurrency(totalSpent)} / ${formatCurrency(trip.budget)}` : formatCurrency(totalSpent)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <QuickLink href={`/trip/${id}/itinerary`} icon={CalendarDays} label="Itinerary" desc={`${activities.length} activities planned`} />
        <QuickLink href={`/trip/${id}/packing`} icon={PackageCheck} label="Packing List" desc={`${packedCount} of ${packingItems.length} packed`} />
        <QuickLink href={`/trip/${id}/budget`} icon={DollarSign} label="Budget" desc={`${formatCurrency(totalSpent)} spent`} />
      </div>
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4">
      <p className="text-sm text-slate-500 mb-1">{label}</p>
      <p className="text-xl font-bold text-slate-800">{value}</p>
    </div>
  );
}

function QuickLink({
  href,
  icon: Icon,
  label,
  desc,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  desc: string;
}) {
  return (
    <Link
      href={href}
      className="bg-white rounded-xl border border-slate-200 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all group"
    >
      <Icon className="w-6 h-6 text-teal-500 mb-3 group-hover:text-teal-600 transition-colors" />
      <h3 className="font-semibold text-slate-800 mb-1">{label}</h3>
      <p className="text-sm text-slate-500">{desc}</p>
    </Link>
  );
}
