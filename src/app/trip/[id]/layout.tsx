"use client";

import { use } from "react";
import { useTrips } from "@/context/TripContext";
import TripSubNav from "@/components/TripSubNav";
import Link from "next/link";
import { ArrowLeft, AlertTriangle } from "lucide-react";

export default function TripLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { getTrip } = useTrips();
  const trip = getTrip(id);

  if (!trip) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <AlertTriangle className="w-12 h-12 text-amber-400 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-slate-800 mb-2">Trip Not Found</h1>
        <p className="text-slate-500 mb-6">This trip doesn&apos;t exist or may have been deleted.</p>
        <Link href="/" className="text-teal-600 hover:text-teal-700 font-medium">
          <ArrowLeft className="w-4 h-4 inline mr-1" />
          Back to trips
        </Link>
      </div>
    );
  }

  return (
    <>
      <TripSubNav tripId={id} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</div>
    </>
  );
}
