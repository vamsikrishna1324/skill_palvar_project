import { useState } from "react";
import { Search, Plus, Filter, Apple } from "lucide-react";
import { foodItems } from "@/data/mockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

const FoodItems = () => {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const categories = ["all", ...new Set(foodItems.map((f) => f.category))];
  const filtered = foodItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesCat = categoryFilter === "all" || item.category === categoryFilter;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl text-foreground">Food Items</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage food items with nutritional data, allergens, and availability
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Add Food Item
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-lg">
            <DialogHeader>
              <DialogTitle className="font-heading">Add Food Item</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Name</Label>
                  <Input placeholder="e.g. Quinoa" className="mt-1.5" />
                </div>
                <div>
                  <Label>Category</Label>
                  <Input placeholder="e.g. Grains" className="mt-1.5" />
                </div>
              </div>
              <div className="grid grid-cols-4 gap-3">
                <div>
                  <Label>Calories</Label>
                  <Input type="number" placeholder="0" className="mt-1.5" />
                </div>
                <div>
                  <Label>Protein (g)</Label>
                  <Input type="number" placeholder="0" className="mt-1.5" />
                </div>
                <div>
                  <Label>Carbs (g)</Label>
                  <Input type="number" placeholder="0" className="mt-1.5" />
                </div>
                <div>
                  <Label>Fat (g)</Label>
                  <Input type="number" placeholder="0" className="mt-1.5" />
                </div>
              </div>
              <div>
                <Label>Allergens (comma-separated)</Label>
                <Input placeholder="e.g. Gluten, Dairy" className="mt-1.5" />
              </div>
              <Button className="w-full">Add Food Item</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search food items..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <div className="flex gap-1.5 overflow-x-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoryFilter(cat)}
              className={`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                categoryFilter === cat
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {cat === "all" ? "All" : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-[2fr_1fr_repeat(4,80px)_1fr_80px] gap-3 border-b border-border bg-muted/50 px-5 py-3 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
          <span>Item</span>
          <span>Category</span>
          <span>Calories</span>
          <span>Protein</span>
          <span>Carbs</span>
          <span>Fat</span>
          <span>Allergens</span>
          <span>Status</span>
        </div>
        {filtered.map((item, i) => (
          <div
            key={item.id}
            className="grid grid-cols-[2fr_1fr_repeat(4,80px)_1fr_80px] gap-3 items-center border-b border-border px-5 py-3.5 last:border-0 hover:bg-muted/30 transition-colors animate-fade-in"
            style={{ animationDelay: `${i * 0.02}s` }}
          >
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                <Apple className="h-4 w-4 text-primary" />
              </div>
              <div>
                <span className="text-sm font-medium text-foreground">{item.name}</span>
                <p className="text-[10px] text-muted-foreground">per {item.unit}</p>
              </div>
            </div>
            <Badge variant="outline" className="w-fit text-xs">{item.category}</Badge>
            <span className="text-sm text-foreground">{item.calories}</span>
            <span className="text-sm text-foreground">{item.protein}g</span>
            <span className="text-sm text-foreground">{item.carbs}g</span>
            <span className="text-sm text-foreground">{item.fat}g</span>
            <div className="flex flex-wrap gap-1">
              {item.allergens.length > 0 ? (
                item.allergens.map((a) => (
                  <span key={a} className="rounded-full bg-destructive/10 px-2 py-0.5 text-[10px] font-medium text-destructive">
                    {a}
                  </span>
                ))
              ) : (
                <span className="text-xs text-muted-foreground">None</span>
              )}
            </div>
            <Badge variant="secondary" className={item.isAvailable ? "bg-success/10 text-success text-xs" : "bg-muted text-muted-foreground text-xs"}>
              {item.isAvailable ? "Available" : "Out"}
            </Badge>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FoodItems;
