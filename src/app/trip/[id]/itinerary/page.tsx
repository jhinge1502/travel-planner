"use client";

import { use, useState } from "react";
import { useTrips } from "@/context/TripContext";
import { getDayCount } from "@/lib/utils";
import { Plus, Clock, Trash2, CalendarDays } from "lucide-react";
import EmptyState from "@/components/EmptyState";

export default function ItineraryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { getTrip, getTripActivities, addActivity, deleteActivity } = useTrips();
  const trip = getTrip(id);

  const [title, setTitle] = useState("");
  const [dayNumber, setDayNumber] = useState(1);
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  if (!trip) return null;

  const activities = getTripActivities(id);
  const dayCount = getDayCount(trip.startDate, trip.endDate);

  const groupedByDay: Record<number, typeof activities> = {};
  for (const a of activities) {
    if (!groupedByDay[a.dayNumber]) groupedByDay[a.dayNumber] = [];
    groupedByDay[a.dayNumber].push(a);
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    addActivity({
      tripId: id,
      dayNumber,
      title: title.trim(),
      time: time || undefined,
      notes: notes.trim() || undefined,
    });
    setTitle("");
    setTime("");
    setNotes("");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Itinerary</h1>

      <form onSubmit={handleAdd} className="bg-white rounded-xl border border-slate-200 p-5 mb-8">
        <h2 className="font-semibold text-slate-700 mb-4">Add Activity</h2>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Activity title"
            className="input-field sm:col-span-2"
            required
          />
          <select
            value={dayNumber}
            onChange={(e) => setDayNumber(Number(e.target.value))}
            className="input-field"
          >
            {Array.from({ length: dayCount }, (_, i) => (
              <option key={i + 1} value={i + 1}>Day {i + 1}</option>
            ))}
          </select>
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="input-field"
          />
        </div>
        <div className="mt-3 flex gap-3">
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Notes (optional)"
            className="input-field flex-1"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 bg-teal-500 hover:bg-teal-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </form>

      {activities.length === 0 ? (
        <EmptyState
          icon={CalendarDays}
          title="No activities yet"
          description="Add your first activity to start building your itinerary."
        />
      ) : (
        <div className="space-y-6">
          {Array.from({ length: dayCount }, (_, i) => i + 1).map((day) => {
            const dayActivities = groupedByDay[day] || [];
            return (
              <div key={day}>
                <h3 className="text-lg font-bold text-slate-700 mb-3">Day {day}</h3>
                {dayActivities.length === 0 ? (
                  <p className="text-sm text-slate-400 italic pl-4">No activities planned</p>
                ) : (
                  <div className="space-y-2">
                    {dayActivities.map((activity) => (
                      <div
                        key={activity.id}
                        className="bg-white rounded-lg border border-slate-200 p-4 flex items-start justify-between group animate-slide-in"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            {activity.time && (
                              <span className="inline-flex items-center gap-1 text-xs font-medium text-teal-600 bg-teal-50 px-2 py-0.5 rounded-full">
                                <Clock className="w-3 h-3" />
                                {activity.time}
                              </span>
                            )}
                            <span className="font-medium text-slate-800">{activity.title}</span>
                          </div>
                          {activity.notes && (
                            <p className="text-sm text-slate-500 mt-1">{activity.notes}</p>
                          )}
                        </div>
                        <button
                          onClick={() => deleteActivity(activity.id)}
                          className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
