"use client";

import { use, useState } from "react";
import { useTrips } from "@/context/TripContext";
import { PACKING_CATEGORIES, CATEGORY_LABELS } from "@/lib/utils";
import { PackingCategory } from "@/types";
import { Plus, Check, Trash2, PackageCheck } from "lucide-react";
import EmptyState from "@/components/EmptyState";

export default function PackingPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { getTrip, getTripPackingItems, addPackingItem, togglePackingItem, deletePackingItem } = useTrips();
  const trip = getTrip(id);

  const [name, setName] = useState("");
  const [category, setCategory] = useState<PackingCategory>("clothes");

  if (!trip) return null;

  const items = getTripPackingItems(id);
  const packedCount = items.filter((p) => p.packed).length;
  const progress = items.length > 0 ? (packedCount / items.length) * 100 : 0;

  const groupedByCategory: Record<string, typeof items> = {};
  for (const item of items) {
    if (!groupedByCategory[item.category]) groupedByCategory[item.category] = [];
    groupedByCategory[item.category].push(item);
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) return;
    addPackingItem({ tripId: id, name: name.trim(), category });
    setName("");
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Packing List</h1>
        <span className="text-sm text-slate-500">{packedCount}/{items.length} packed</span>
      </div>

      {items.length > 0 && (
        <div className="mb-8">
          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
            <div
              className="bg-teal-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-slate-400 mt-1">{Math.round(progress)}% complete</p>
        </div>
      )}

      <form onSubmit={handleAdd} className="bg-white rounded-xl border border-slate-200 p-5 mb-8">
        <h2 className="font-semibold text-slate-700 mb-4">Add Item</h2>
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto] gap-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Item name"
            className="input-field"
            required
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as PackingCategory)}
            className="input-field sm:w-40"
          >
            {PACKING_CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{CATEGORY_LABELS[cat]}</option>
            ))}
          </select>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 bg-teal-500 hover:bg-teal-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        </div>
      </form>

      {items.length === 0 ? (
        <EmptyState
          icon={PackageCheck}
          title="Nothing to pack yet"
          description="Add items to your packing list to stay organized."
        />
      ) : (
        <div className="space-y-6">
          {PACKING_CATEGORIES.map((cat) => {
            const categoryItems = groupedByCategory[cat];
            if (!categoryItems || categoryItems.length === 0) return null;
            return (
              <div key={cat}>
                <h3 className="text-lg font-bold text-slate-700 mb-3">{CATEGORY_LABELS[cat]}</h3>
                <div className="space-y-2">
                  {categoryItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white rounded-lg border border-slate-200 px-4 py-3 flex items-center justify-between group animate-slide-in"
                    >
                      <button
                        onClick={() => togglePackingItem(item.id)}
                        className="flex items-center gap-3 flex-1"
                      >
                        <div
                          className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                            item.packed
                              ? "bg-teal-500 border-teal-500"
                              : "border-slate-300 hover:border-teal-400"
                          }`}
                        >
                          {item.packed && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <span className={`text-sm ${item.packed ? "text-slate-400 line-through" : "text-slate-700"}`}>
                          {item.name}
                        </span>
                      </button>
                      <button
                        onClick={() => deletePackingItem(item.id)}
                        className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
