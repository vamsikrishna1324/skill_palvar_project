import { ChevronLeft, ChevronRight, AlertTriangle } from "lucide-react";
import { weeklyMealPlan } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const mealSlots = ["breakfast", "lunch", "dinner", "snack"] as const;
const slotLabels = { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snack: "Snack" };
const slotTimes = { breakfast: "7:30 AM", lunch: "12:00 PM", dinner: "6:00 PM", snack: "3:00 PM" };

const MealPlanner = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl text-foreground">Meal Planner</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Weekly personalized meal plans with allergy-safe options
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm font-medium text-foreground">Feb 17 – 21, 2026</span>
          <Button variant="outline" size="icon">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[900px]">
          {/* Header */}
          <div className="grid grid-cols-[100px_repeat(5,1fr)] gap-2 mb-2">
            <div />
            {weeklyMealPlan.map((day) => (
              <div key={day.id} className="rounded-lg bg-primary/10 p-3 text-center">
                <p className="font-heading text-sm text-primary">{day.day}</p>
              </div>
            ))}
          </div>

          {/* Rows */}
          {mealSlots.map((slot) => (
            <div key={slot} className="grid grid-cols-[100px_repeat(5,1fr)] gap-2 mb-2">
              <div className="flex flex-col justify-center rounded-lg bg-muted p-3">
                <p className="text-xs font-semibold text-foreground">{slotLabels[slot]}</p>
                <p className="text-[10px] text-muted-foreground">{slotTimes[slot]}</p>
              </div>
              {weeklyMealPlan.map((day, i) => {
                const meal = day[slot];
                return (
                  <div
                    key={day.id}
                    className="rounded-lg border border-border bg-card p-3 transition-all hover:shadow-md hover:border-primary/30 cursor-pointer animate-fade-in"
                    style={{ animationDelay: `${i * 0.03}s` }}
                  >
                    <p className="font-heading text-sm text-card-foreground">{meal.name}</p>
                    <p className="mt-0.5 text-[10px] text-muted-foreground">{meal.calories} cal</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {meal.items.slice(0, 2).map((item) => (
                        <span key={item} className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] text-muted-foreground">
                          {item}
                        </span>
                      ))}
                      {meal.items.length > 2 && (
                        <span className="rounded-full bg-muted px-1.5 py-0.5 text-[9px] text-muted-foreground">
                          +{meal.items.length - 2}
                        </span>
                      )}
                    </div>
                    {meal.allergens.length > 0 && (
                      <div className="mt-2 flex items-center gap-1">
                        <AlertTriangle className="h-3 w-3 text-destructive" />
                        <span className="text-[9px] font-medium text-destructive">
                          {meal.allergens.join(", ")}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 rounded-lg border border-border bg-card p-4">
        <span className="text-xs font-medium text-muted-foreground">Legend:</span>
        <div className="flex items-center gap-1.5">
          <AlertTriangle className="h-3.5 w-3.5 text-destructive" />
          <span className="text-xs text-muted-foreground">Contains allergens</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="h-3 w-3 rounded bg-primary/10" />
          <span className="text-xs text-muted-foreground">Personalized for preferences</span>
        </div>
      </div>
    </div>
  );
};

export default MealPlanner;
