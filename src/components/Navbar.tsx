"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plane, Plus } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <Plane className="w-6 h-6 text-teal-500 group-hover:text-teal-600 transition-colors" />
            <span className="text-xl font-bold text-slate-800 font-[family-name:var(--font-heading)]">
              Travel Planner
            </span>
          </Link>
          {pathname !== "/new-trip" && (
            <Link
              href="/new-trip"
              className="inline-flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors"
            >
              <Plus className="w-4 h-4" />
              New Trip
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
