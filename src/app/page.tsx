import { Plane } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center">
      <Plane className="w-16 h-16 text-teal-500 mb-4" />
      <h1 className="text-4xl font-bold text-slate-800 mb-2">Travel Planner</h1>
      <p className="text-lg text-slate-500">Your trips, organized.</p>
    </div>
  );
}
