import { Search, Filter, Plus, Trash2 } from "lucide-react";
import { useState, useEffect } from "react";
import axios from "axios";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

// Match backend schema
interface Resident {
  _id: string;
  name: string;
  room_number: string;
  dietary_preferences: string[];
  allergies: string[];
  medical_conditions: string[];
}

const Residents = () => {
  const [search, setSearch] = useState("");
  const [residents, setResidents] = useState<Resident[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  // Form State
  const [newName, setNewName] = useState("");
  const [newRoom, setNewRoom] = useState("");
  const [newPrefs, setNewPrefs] = useState("");
  const [newAllergies, setNewAllergies] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // Hardcode token or skip if auth is disabled in dev
  // In a real app we would get this from Context/Zustand
  const headers = { Authorization: `Bearer MY_TOKEN` }; // Adapt based on auth strategy. 
  // Let's configure axios to default to our backend port
  const api = axios.create({ baseURL: "http://localhost:8000" });

  const fetchResidents = async () => {
    try {
      setIsLoading(true);
      // If authentication isn't strictly enforced on GET, or if we bypass it here for demo
      const res = await api.get("/api/residents/");
      setResidents(res.data);
    } catch (error) {
      console.error("Failed to fetch residents", error);
      toast({ title: "Error", description: "Could not load residents", variant: "destructive" });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchResidents();
  }, []);

  const handleCreateResident = async () => {
    if (!newName || !newRoom) {
      toast({ title: "Validation Error", description: "Name and Room are required." });
      return;
    }

    try {
      const payload = {
        name: newName,
        room_number: newRoom,
        dietary_preferences: newPrefs.split(",").map(i => i.trim()).filter(Boolean),
        allergies: newAllergies.split(",").map(i => i.trim()).filter(Boolean),
        medical_conditions: []
      };

      await api.post("/api/residents/", payload);
      toast({ title: "Success", description: "Resident added!" });
      setIsDialogOpen(false);

      // Reset form
      setNewName("");
      setNewRoom("");
      setNewPrefs("");
      setNewAllergies("");

      fetchResidents();
    } catch (error) {
      toast({ title: "Error", description: "Could not add resident", variant: "destructive" });
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/api/residents/${id}`);
      toast({ title: "Deleted", description: "Resident has been removed." });
      fetchResidents();
    } catch (error) {
      toast({ title: "Error", description: "Could not delete resident", variant: "destructive" });
    }
  };

  const filtered = residents.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading text-3xl text-foreground">Residents</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage resident profiles, dietary preferences, and allergies
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" /> Add Resident
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Resident</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <Input placeholder="Full Name" value={newName} onChange={(e) => setNewName(e.target.value)} />
              <Input placeholder="Room Number (e.g., 101A)" value={newRoom} onChange={(e) => setNewRoom(e.target.value)} />
              <Input placeholder="Dietary Preferences (comma separated)" value={newPrefs} onChange={(e) => setNewPrefs(e.target.value)} />
              <Input placeholder="Allergies (comma separated)" value={newAllergies} onChange={(e) => setNewAllergies(e.target.value)} />
            </div>
            <DialogFooter>
              <Button onClick={handleCreateResident}>Save Resident</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search residents..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" /> Filters
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {isLoading ? (
          <p className="text-muted-foreground p-4">Loading residents...</p>
        ) : filtered.length === 0 ? (
          <p className="text-muted-foreground p-4">No residents found.</p>
        ) : (
          filtered.map((resident, i) => (
            <div
              key={resident._id}
              className="rounded-xl border border-border bg-card p-5 transition-shadow hover:shadow-md animate-fade-in relative group"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-destructive hover:text-destructive hover:bg-destructive/10"
                onClick={() => handleDelete(resident._id)}
              >
                <Trash2 className="h-4 w-4" />
              </Button>
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 font-heading text-lg text-primary">
                  {resident.name.substring(0, 2).toUpperCase()}
                </div>
                <div className="flex-1 pr-6">
                  <h3 className="font-heading text-lg text-card-foreground">{resident.name}</h3>
                  <p className="text-xs text-muted-foreground">Room {resident.room_number}</p>
                </div>
              </div>

              {resident.allergies && resident.allergies.length > 0 && (
                <div className="mt-4">
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-destructive">
                    Allergies
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {resident.allergies.map((a) => (
                      <Badge key={a} variant="secondary" className="bg-destructive/10 text-destructive text-xs">
                        {a}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {resident.dietary_preferences && resident.dietary_preferences.length > 0 && (
                <div className="mt-3">
                  <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Preferences
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {resident.dietary_preferences.map((p) => (
                      <Badge key={p} variant="secondary" className="text-xs">
                        {p}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Residents;
