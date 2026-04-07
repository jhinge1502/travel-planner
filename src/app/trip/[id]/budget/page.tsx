"use client";

import { use, useState } from "react";
import { useTrips } from "@/context/TripContext";
import { BUDGET_CATEGORIES, CATEGORY_LABELS, formatCurrency } from "@/lib/utils";
import { BudgetCategory } from "@/types";
import { Plus, Trash2, DollarSign, AlertCircle } from "lucide-react";
import EmptyState from "@/components/EmptyState";

export default function BudgetPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { getTrip, getTripBudgetItems, addBudgetItem, deleteBudgetItem } = useTrips();
  const trip = getTrip(id);

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState<BudgetCategory>("food");

  if (!trip) return null;

  const items = getTripBudgetItems(id);
  const totalSpent = items.reduce((sum, b) => sum + b.amount, 0);
  const overBudget = trip.budget ? totalSpent > trip.budget : false;
  const budgetPercent = trip.budget ? Math.min((totalSpent / trip.budget) * 100, 100) : 0;

  const categoryTotals: Record<string, number> = {};
  for (const item of items) {
    categoryTotals[item.category] = (categoryTotals[item.category] || 0) + item.amount;
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!description.trim() || !amount || Number(amount) <= 0) return;
    addBudgetItem({
      tripId: id,
      description: description.trim(),
      amount: Number(amount),
      category,
    });
    setDescription("");
    setAmount("");
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Budget</h1>

      {trip.budget && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 mb-8">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm text-slate-500">Total spent</span>
            <span className={`text-2xl font-bold ${overBudget ? "text-red-500" : "text-slate-800"}`}>
              {formatCurrency(totalSpent)}
              <span className="text-sm font-normal text-slate-400"> / {formatCurrency(trip.budget)}</span>
            </span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${overBudget ? "bg-red-500" : "bg-teal-500"}`}
              style={{ width: `${budgetPercent}%` }}
            />
          </div>
          {overBudget && (
            <div className="flex items-center gap-1.5 text-red-500 text-sm mt-2">
              <AlertCircle className="w-4 h-4" />
              Over budget by {formatCurrency(totalSpent - trip.budget)}
            </div>
          )}
        </div>
      )}

      {Object.keys(categoryTotals).length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-8">
          {BUDGET_CATEGORIES.map((cat) => {
            const total = categoryTotals[cat];
            if (!total) return null;
            return (
              <div key={cat} className="bg-white rounded-lg border border-slate-200 p-3">
                <p className="text-xs text-slate-500">{CATEGORY_LABELS[cat]}</p>
                <p className="text-lg font-bold text-slate-800">{formatCurrency(total)}</p>
              </div>
            );
          })}
        </div>
      )}

      <form onSubmit={handleAdd} className="bg-white rounded-xl border border-slate-200 p-5 mb-8">
        <h2 className="font-semibold text-slate-700 mb-4">Add Expense</h2>
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_auto_auto] gap-3">
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Description"
            className="input-field"
            required
          />
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Amount"
            min="0"
            step="0.01"
            className="input-field sm:w-28"
            required
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as BudgetCategory)}
            className="input-field sm:w-36"
          >
            {BUDGET_CATEGORIES.map((cat) => (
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
          icon={DollarSign}
          title="No expenses yet"
          description="Track your trip spending by adding expenses."
        />
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-slate-200 px-4 py-3 flex items-center justify-between group animate-slide-in"
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">
                  {CATEGORY_LABELS[item.category]}
                </span>
                <span className="text-sm text-slate-700">{item.description}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-slate-800">{formatCurrency(item.amount)}</span>
                <button
                  onClick={() => deleteBudgetItem(item.id)}
                  className="text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
