import { Package, Search, AlertTriangle, CheckCircle2, Clock, Plus, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

interface InventoryItem {
  _id: string;
  name: string;
  category: string;
  stock_quantity: number;
  unit: string;
  expiry_date: string;
  status: "sufficient" | "low" | "critical";
}

const statusConfig = {
  sufficient: { label: "Sufficient", className: "bg-success/10 text-success", icon: CheckCircle2, progressColor: "bg-success" },
  low: { label: "Low", className: "bg-warning/10 text-warning", icon: Clock, progressColor: "bg-warning" },
  critical: { label: "Critical", className: "bg-destructive/10 text-destructive", icon: AlertTriangle, progressColor: "bg-destructive" },
};

const Inventory = () => {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const [inventoryItems, setInventoryItems] = useState<InventoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCat, setNewCat] = useState("Protein");
  const [newQty, setNewQty] = useState("");
  const [newUnit, setNewUnit] = useState("lbs");
  const [newExpiry, setNewExpiry] = useState("");

  const api = axios.create({ baseURL: "http://localhost:8000" });

  const fetchInventory = async () => {
    try {
      setIsLoading(true);
      const res = await api.get("/api/inventory/");
      setInventoryItems(res.data);
    } catch (error) {
      console.error(error);
      toast({ title: "Error", description: "Failed to fetch inventory", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleCreateItem = async () => {
    if (!newName || !newQty || !newExpiry) {
      toast({ title: "Validation Error", description: "Please fill out all required fields." });
      return;
    }

    // Auto-calculate status
    const qty = parseInt(newQty);
    let status = "sufficient";
    if (qty < 10) status = "low";
    if (qty < 5) status = "critical";

    try {
      const payload = {
        name: newName,
        category: newCat,
        stock_quantity: qty,
        unit: newUnit,
        expiry_date: newExpiry,
        status: status,
        allergens: []
      };
      await api.post("/api/inventory/", payload);
      toast({ title: "Success", description: "Item added to inventory!" });
      setIsDialogOpen(false);
      setNewName("");
      setNewQty("");
      setNewExpiry("");
      fetchInventory();
    } catch (error) {
      toast({ title: "Error", description: "Could not add item", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/api/inventory/${id}`);
      toast({ title: "Deleted", description: "Item removed from inventory." });
      fetchInventory();
    } catch (error) {
      toast({ title: "Error", description: "Could not delete item", variant: "destructive" });
    }
  };

  const categories = ["all", ...new Set(inventoryItems.map((i) => i.category))];
  const filtered = inventoryItems.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filter === "all" || item.category === filter;
    return matchesSearch && matchesCategory;
  });

  const getProgressValue = (status: string) => {
    if (status === "sufficient") return 75;
    if (status === "low") return 35;
    return 10;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl text-foreground">Inventory</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track food stock levels and expiry dates to minimize waste
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Add Item
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Inventory Item</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Input placeholder="Item Name (e.g., Chicken Breast)" value={newName} onChange={(e) => setNewName(e.target.value)} />
              <select value={newCat} onChange={(e) => setNewCat(e.target.value)} className="rounded-lg border bg-background px-3 py-2 text-sm">
                <option>Protein</option>
                <option>Grains</option>
                <option>Produce</option>
                <option>Dairy</option>
                <option>Pantry</option>
              </select>
              <div className="flex gap-2">
                <Input type="number" placeholder="Quantity" value={newQty} onChange={(e) => setNewQty(e.target.value)} className="flex-1" />
                <Input placeholder="Unit (lbs, cups)" value={newUnit} onChange={(e) => setNewUnit(e.target.value)} className="w-24" />
              </div>
              <Input type="date" value={newExpiry} onChange={(e) => setNewExpiry(e.target.value)} />
            </div>
            <DialogFooter>
              <Button onClick={handleCreateItem}>Save Item</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="rounded-xl border border-border bg-card p-4 text-center">
          <p className="font-heading text-2xl text-foreground">{inventoryItems.length}</p>
          <p className="text-xs text-muted-foreground">Total Items</p>
        </div>
        <div className="rounded-xl border border-warning/20 bg-warning/5 p-4 text-center">
          <p className="font-heading text-2xl text-warning">{inventoryItems.filter((i) => i.status === "low").length}</p>
          <p className="text-xs text-muted-foreground">Low Stock</p>
        </div>
        <div className="rounded-xl border border-destructive/20 bg-destructive/5 p-4 text-center">
          <p className="font-heading text-2xl text-destructive">{inventoryItems.filter((i) => i.status === "critical").length}</p>
          <p className="text-xs text-muted-foreground">Critical</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search inventory..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
        </div>
        <div className="flex gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition-colors ${filter === cat
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
                }`}
            >
              {cat === "all" ? "All" : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-4 border-b border-border bg-muted/50 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <span>Item</span>
          <span>Category</span>
          <span>Quantity</span>
          <span>Expiry</span>
          <span>Status</span>
        </div>
        {isLoading ? (
          <div className="p-5 text-muted-foreground text-center">Loading inventory...</div>
        ) : filtered.length === 0 ? (
          <div className="p-5 text-muted-foreground text-center">No items found.</div>
        ) : (
          filtered.map((item, i) => {
            const config = statusConfig[item.status] || statusConfig.sufficient;
            const StatusIcon = config.icon;
            return (
              <div
                key={item._id}
                className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_auto] gap-4 items-center border-b border-border px-5 py-4 last:border-0 hover:bg-muted/30 transition-colors animate-fade-in group"
                style={{ animationDelay: `${i * 0.03}s` }}
              >
                <div className="flex items-center gap-3">
                  <Package className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">{item.name}</span>
                </div>
                <Badge variant="outline" className="w-fit text-xs">{item.category}</Badge>
                <div>
                  <span className="text-sm text-foreground">{item.stock_quantity} {item.unit}</span>
                  <div className="mt-1 h-1.5 w-20 overflow-hidden rounded-full bg-muted">
                    <div className={`h-full rounded-full ${config.progressColor}`} style={{ width: `${getProgressValue(item.status)}%` }} />
                  </div>
                </div>
                <span className="text-sm text-muted-foreground">{item.expiry_date ? new Date(item.expiry_date).toLocaleDateString() : "N/A"}</span>
                <div className="flex items-center gap-1.5">
                  <StatusIcon className="h-3.5 w-3.5" />
                  <Badge variant="secondary" className={`${config.className} text-xs`}>
                    {config.label}
                  </Badge>
                </div>
                <div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10 h-8 w-8"
                    onClick={() => handleDelete(item._id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Inventory;
