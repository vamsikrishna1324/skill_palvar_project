import { useState } from "react";
import { Search, Filter, ClipboardList } from "lucide-react";
import { serviceLogs } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const statusStyles = {
  served: "bg-success/10 text-success",
  substituted: "bg-info/10 text-info",
  skipped: "bg-muted text-muted-foreground",
  refused: "bg-destructive/10 text-destructive",
};

const wasteStyles = {
  none: "bg-success/10 text-success",
  minimal: "bg-success/10 text-success",
  moderate: "bg-warning/10 text-warning",
  significant: "bg-destructive/10 text-destructive",
};

const MealServiceLog = () => {
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("2026-02-21");
  const [slotFilter, setSlotFilter] = useState<string>("all");

  const filtered = serviceLogs.filter((log) => {
    const matchesSearch = log.residentName.toLowerCase().includes(search.toLowerCase()) ||
      log.mealServed.toLowerCase().includes(search.toLowerCase());
    const matchesDate = !dateFilter || log.date === dateFilter;
    const matchesSlot = slotFilter === "all" || log.mealSlot === slotFilter;
    return matchesSearch && matchesDate && matchesSlot;
  });

  const totalServed = filtered.filter((l) => l.status === "served").length;
  const totalSubstituted = filtered.filter((l) => l.status === "substituted").length;
  const totalRefused = filtered.filter((l) => l.status === "refused").length;
  const avgSatisfaction = filtered.filter((l) => l.satisfaction > 0).length > 0
    ? (filtered.filter((l) => l.satisfaction > 0).reduce((a, l) => a + l.satisfaction, 0) / filtered.filter((l) => l.satisfaction > 0).length).toFixed(1)
    : "N/A";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl text-foreground">Meal Service Log</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track served meals, satisfaction, and food waste per resident
          </p>
        </div>
        <Button className="gap-2">
          <ClipboardList className="h-4 w-4" /> Log New Service
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-xl border border-border bg-card p-4 text-center">
          <p className="font-heading text-2xl text-foreground">{totalServed}</p>
          <p className="text-xs text-muted-foreground">Served</p>
        </div>
        <div className="rounded-xl border border-info/20 bg-info/5 p-4 text-center">
          <p className="font-heading text-2xl text-info">{totalSubstituted}</p>
          <p className="text-xs text-muted-foreground">Substituted</p>
        </div>
        <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-center">
          <p className="font-heading text-2xl text-destructive">{totalRefused}</p>
          <p className="text-xs text-muted-foreground">Refused</p>
        </div>
        <div className="rounded-xl border border-success/20 bg-success/5 p-4 text-center">
          <p className="font-heading text-2xl text-success">{avgSatisfaction}</p>
          <p className="text-xs text-muted-foreground">Avg. Satisfaction</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search by resident or meal..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <Input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} className="w-44" />
        <div className="flex gap-1.5">
          {["all", "breakfast", "lunch", "dinner", "snack"].map((slot) => (
            <button
              key={slot}
              onClick={() => setSlotFilter(slot)}
              className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium capitalize transition-colors ${
                slotFilter === slot
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {slot === "all" ? "All Meals" : slot}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-[1.5fr_1fr_1.5fr_100px_80px_100px_1.5fr] gap-3 border-b border-border bg-muted/50 px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          <span>Resident</span>
          <span>Meal Slot</span>
          <span>Meal Served</span>
          <span>Status</span>
          <span>Rating</span>
          <span>Waste</span>
          <span>Notes</span>
        </div>
        {filtered.map((log, i) => (
          <div
            key={log.id}
            className="grid grid-cols-[1.5fr_1fr_1.5fr_100px_80px_100px_1.5fr] gap-3 items-center border-b border-border px-5 py-3.5 last:border-0 hover:bg-muted/30 transition-colors animate-fade-in"
            style={{ animationDelay: `${i * 0.02}s` }}
          >
            <span className="text-sm font-medium text-foreground">{log.residentName}</span>
            <span className="text-sm capitalize text-muted-foreground">{log.mealSlot}</span>
            <span className="text-sm text-foreground">{log.mealServed}</span>
            <Badge variant="secondary" className={`${statusStyles[log.status]} text-xs w-fit capitalize`}>
              {log.status}
            </Badge>
            <div className="flex gap-0.5">
              {log.satisfaction > 0 ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={`text-xs ${i < log.satisfaction ? "text-accent" : "text-border"}`}>★</span>
                ))
              ) : (
                <span className="text-xs text-muted-foreground">—</span>
              )}
            </div>
            <Badge variant="secondary" className={`${wasteStyles[log.waste]} text-xs w-fit capitalize`}>
              {log.waste}
            </Badge>
            <span className="text-xs text-muted-foreground truncate">{log.notes || "—"}</span>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="p-8 text-center text-sm text-muted-foreground">No service logs found for the selected filters.</div>
        )}
      </div>
    </div>
  );
};

export default MealServiceLog;
