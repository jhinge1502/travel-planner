"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plane } from "lucide-react";
import Link from "next/link";
import { useTrips } from "@/context/TripContext";

export default function NewTripPage() {
  const router = useRouter();
  const { addTrip } = useTrips();

  const [name, setName] = useState("");
  const [destination, setDestination] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [budget, setBudget] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Trip name is required";
    if (!destination.trim()) errs.destination = "Destination is required";
    if (!startDate) errs.startDate = "Start date is required";
    if (!endDate) errs.endDate = "End date is required";
    if (startDate && endDate && endDate < startDate) errs.endDate = "End date must be after start date";
    if (budget && (isNaN(Number(budget)) || Number(budget) < 0)) errs.budget = "Budget must be a positive number";
    return errs;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const tripId = addTrip({
      name: name.trim(),
      destination: destination.trim(),
      startDate,
      endDate,
      coverImage: coverImage.trim() || undefined,
      budget: budget ? Number(budget) : undefined,
    });

    router.push(`/trip/${tripId}`);
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/" className="inline-flex items-center gap-1.5 text-slate-500 hover:text-teal-600 text-sm mb-6 transition-colors">
        <ArrowLeft className="w-4 h-4" />
        Back to trips
      </Link>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center">
            <Plane className="w-5 h-5 text-teal-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-slate-800">New Trip</h1>
            <p className="text-sm text-slate-500">Plan your next adventure</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Field label="Trip Name" error={errors.name}>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Summer in Barcelona"
              className="input-field"
            />
          </Field>

          <Field label="Destination" error={errors.destination}>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g., Barcelona, Spain"
              className="input-field"
            />
          </Field>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <Field label="Start Date" error={errors.startDate}>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="input-field"
              />
            </Field>
            <Field label="End Date" error={errors.endDate}>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="input-field"
              />
            </Field>
          </div>

          <Field label="Cover Image URL" error={errors.coverImage} optional>
            <input
              type="url"
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="input-field"
            />
          </Field>

          <Field label="Budget (USD)" error={errors.budget} optional>
            <input
              type="number"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="e.g., 2000"
              min="0"
              className="input-field"
            />
          </Field>

          <button
            type="submit"
            className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-lg font-medium transition-colors"
          >
            Create Trip
          </button>
        </form>
      </div>
    </div>
  );
}

function Field({
  label,
  error,
  optional,
  children,
}: {
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {label}
        {optional && <span className="text-slate-400 font-normal ml-1">(optional)</span>}
      </label>
      {children}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
