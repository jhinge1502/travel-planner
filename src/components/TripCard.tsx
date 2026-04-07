"use client";

import Link from "next/link";
import { MapPin, Calendar, DollarSign } from "lucide-react";
import { Trip } from "@/types";
import { formatDate, formatCurrency, getDaysUntil } from "@/lib/utils";

export default function TripCard({ trip }: { trip: Trip }) {
  const daysUntil = getDaysUntil(trip.startDate);
  const isPast = getDaysUntil(trip.endDate) < 0;
  const isOngoing = daysUntil <= 0 && !isPast;

  return (
    <Link href={`/trip/${trip.id}`} className="group block">
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200">
        <div className="h-40 bg-gradient-to-br from-teal-400 to-teal-600 relative overflow-hidden">
          {trip.coverImage && (
            <img
              src={trip.coverImage}
              alt={trip.destination}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          )}
          {isOngoing && (
            <span className="absolute top-3 right-3 bg-amber-400 text-amber-900 text-xs font-bold px-2 py-1 rounded-full">
              Ongoing
            </span>
          )}
          {!isPast && !isOngoing && daysUntil <= 14 && (
            <span className="absolute top-3 right-3 bg-white/90 text-teal-700 text-xs font-bold px-2 py-1 rounded-full">
              {daysUntil} days away
            </span>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-bold text-lg text-slate-800 mb-1 group-hover:text-teal-600 transition-colors">
            {trip.name}
          </h3>
          <div className="flex items-center gap-1.5 text-slate-500 text-sm mb-2">
            <MapPin className="w-3.5 h-3.5" />
            <span>{trip.destination}</span>
          </div>
          <div className="flex items-center justify-between text-sm text-slate-400">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{formatDate(trip.startDate)} - {formatDate(trip.endDate)}</span>
            </div>
            {trip.budget && (
              <div className="flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5" />
                <span>{formatCurrency(trip.budget)}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
