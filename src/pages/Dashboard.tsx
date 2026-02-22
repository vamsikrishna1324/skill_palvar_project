import { Users, CalendarDays, AlertTriangle, Heart, TrendingUp, Clock } from "lucide-react";
import StatCard from "@/components/StatCard";
import { residents, weeklyMealPlan, inventoryItems } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";

const Dashboard = () => {
  const lowStockItems = inventoryItems.filter((i) => i.status !== "sufficient");
  const avgSatisfaction = (residents.reduce((a, r) => a + r.satisfaction, 0) / residents.length).toFixed(1);
  const todayMeal = weeklyMealPlan[0];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl text-foreground">Dashboard</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Overview of your meal planning and resident satisfaction
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} title="Total Residents" value={residents.length} subtitle="Active meal plans" variant="primary" />
        <StatCard icon={CalendarDays} title="Meals Planned" value={weeklyMealPlan.length * 4} subtitle="This week" trend={{ value: "12% vs last week", positive: true }} />
        <StatCard icon={AlertTriangle} title="Inventory Alerts" value={lowStockItems.length} subtitle="Items need attention" variant="warning" />
        <StatCard icon={Heart} title="Avg. Satisfaction" value={`${avgSatisfaction}/5`} subtitle="Resident rating" variant="success" trend={{ value: "0.3 pts", positive: true }} />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Today's Meals */}
        <div className="col-span-2 rounded-xl border border-border bg-card p-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-heading text-xl text-card-foreground">Today's Meals</h2>
            <Badge variant="secondary" className="bg-primary/10 text-primary">
              {todayMeal.day}
            </Badge>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Breakfast", meal: todayMeal.breakfast, time: "7:30 AM" },
              { label: "Lunch", meal: todayMeal.lunch, time: "12:00 PM" },
              { label: "Dinner", meal: todayMeal.dinner, time: "6:00 PM" },
              { label: "Snack", meal: todayMeal.snack, time: "3:00 PM" },
            ].map((slot) => (
              <div key={slot.label} className="rounded-lg border border-border bg-background p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {slot.label}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" /> {slot.time}
                  </span>
                </div>
                <p className="mt-2 font-heading text-lg text-foreground">{slot.meal.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{slot.meal.calories} cal</p>
                <div className="mt-2 flex flex-wrap gap-1">
                  {slot.meal.items.slice(0, 3).map((item) => (
                    <span key={item} className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground">
                      {item}
                    </span>
                  ))}
                </div>
                {slot.meal.allergens.length > 0 && (
                  <div className="mt-2 flex gap-1">
                    {slot.meal.allergens.map((a) => (
                      <span key={a} className="rounded-full bg-destructive/10 px-2 py-0.5 text-[10px] font-medium text-destructive">
                        ⚠ {a}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Inventory Alerts */}
        <div className="rounded-xl border border-border bg-card p-6 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <h2 className="font-heading text-xl text-card-foreground">Inventory Alerts</h2>
          <p className="mb-4 text-xs text-muted-foreground">Items requiring attention</p>
          <div className="space-y-3">
            {lowStockItems.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-lg border border-border bg-background p-3">
                <div>
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.quantity} {item.unit} remaining
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className={
                    item.status === "critical"
                      ? "bg-destructive/10 text-destructive"
                      : "bg-warning/10 text-warning"
                  }
                >
                  {item.status}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dietary Compliance */}
      <div className="rounded-xl border border-border bg-card p-6 animate-fade-in" style={{ animationDelay: "0.3s" }}>
        <div className="mb-4 flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-primary" />
          <h2 className="font-heading text-xl text-card-foreground">Dietary Compliance</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {residents.map((resident) => (
            <div key={resident.id} className="rounded-lg border border-border p-3 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {resident.avatar}
              </div>
              <p className="mt-2 text-xs font-medium text-foreground">{resident.name.split(" ")[0]}</p>
              <div className="mt-1 flex justify-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className={`text-xs ${i < resident.satisfaction ? "text-accent" : "text-border"}`}>
                    ★
                  </span>
                ))}
              </div>
              <div className="mt-1 flex flex-wrap justify-center gap-1">
                {resident.dietaryRestrictions.map((r) => (
                  <span key={r} className="rounded bg-muted px-1 py-0.5 text-[9px] text-muted-foreground">
                    {r}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
