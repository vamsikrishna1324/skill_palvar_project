import { CalendarRange, Plus, Play, Pause, Archive } from "lucide-react";
import { cycleMenus } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const statusConfig = {
  active: { label: "Active", className: "bg-success/10 text-success", icon: Play },
  draft: { label: "Draft", className: "bg-info/10 text-info", icon: Pause },
  archived: { label: "Archived", className: "bg-muted text-muted-foreground", icon: Archive },
};

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const slots = ["breakfast", "lunch", "dinner"];

const CycleMenus = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl text-foreground">Cycle Menus</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage rotating meal cycles to ensure variety and reduce repetition
          </p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> New Cycle Menu
        </Button>
      </div>

      <div className="grid gap-6">
        {cycleMenus.map((menu, i) => {
          const config = statusConfig[menu.status];
          const StatusIcon = config.icon;
          const weekMeals = menu.meals.filter((m) => m.week === menu.currentWeek);

          return (
            <div
              key={menu.id}
              className="rounded-xl border border-border bg-card overflow-hidden animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border p-5">
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10">
                    <CalendarRange className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-heading text-lg text-card-foreground">{menu.name}</h3>
                    <p className="text-xs text-muted-foreground">
                      {menu.weeks}-week cycle • Week {menu.currentWeek} of {menu.weeks} • Started {new Date(menu.startDate).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="secondary" className={`${config.className} gap-1`}>
                    <StatusIcon className="h-3 w-3" />
                    {config.label}
                  </Badge>
                  <Button variant="outline" size="sm">Edit</Button>
                </div>
              </div>

              {/* Weekly Grid Preview */}
              {weekMeals.length > 0 && (
                <div className="p-5">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Week {menu.currentWeek} Preview
                  </p>
                  <div className="grid grid-cols-[80px_repeat(7,1fr)] gap-1.5">
                    <div />
                    {days.map((day) => (
                      <div key={day} className="rounded bg-muted px-2 py-1.5 text-center text-[10px] font-semibold text-foreground">
                        {day.slice(0, 3)}
                      </div>
                    ))}
                    {slots.map((slot) => (
                      <>
                        <div key={slot} className="flex items-center text-[10px] font-medium capitalize text-muted-foreground">
                          {slot}
                        </div>
                        {days.map((day) => {
                          const meal = weekMeals.find((m) => m.day === day && m.slot === slot);
                          return (
                            <div
                              key={`${day}-${slot}`}
                              className={`rounded border p-1.5 text-[10px] ${
                                meal
                                  ? "border-primary/20 bg-primary/5 text-foreground"
                                  : "border-border bg-muted/30 text-muted-foreground"
                              }`}
                            >
                              {meal?.mealName || "—"}
                            </div>
                          );
                        })}
                      </>
                    ))}
                  </div>
                </div>
              )}

              {weekMeals.length === 0 && (
                <div className="p-8 text-center text-sm text-muted-foreground">
                  No meals configured yet. Click Edit to set up this cycle menu.
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CycleMenus;
