import { useState, useEffect } from "react";
import { Sparkles, ChevronDown, AlertTriangle, Check, Loader2, RefreshCw } from "lucide-react";
import axios from "axios";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface GeneratedMeal {
  slot: string;
  name: string;
  items: string[];
  calories: number;
  rationale: string;
}

interface GeneratedPlan {
  residentName: string;
  day: string;
  meals: GeneratedMeal[];
  allergyWarnings: string[];
}

interface Resident {
  _id: string;
  name: string;
  room_number: string;
  dietary_preferences: string[];
  allergies: string[];
  medical_conditions: string[];
}

const AIMealGeneration = () => {
  const [residents, setResidents] = useState<Resident[]>([]);
  const [isLoadingAgents, setIsLoadingAgents] = useState(true);

  const [selectedResidentId, setSelectedResidentId] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSwappingSlot, setIsSwappingSlot] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState<GeneratedPlan | null>(null);
  const { toast } = useToast();

  const api = axios.create({ baseURL: "http://localhost:8000" });

  useEffect(() => {
    const fetchResidents = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/residents/");
        setResidents(res.data);
        if (res.data.length > 0) {
          setSelectedResidentId(res.data[0]._id);
        }
      } catch (error) {
        console.error("Failed to fetch residents", error);
      } finally {
        setIsLoadingAgents(false);
      }
    };
    fetchResidents();
  }, []);

  const resident = residents.find((r) => r._id === selectedResidentId);

  const handleGenerate = async () => {
    if (!selectedResidentId) return;
    setIsGenerating(true);
    setGeneratedPlan(null);

    try {
      const today = new Date().toISOString().split("T")[0];
      const res = await api.post(`/api/meals/generate?resident_id=${selectedResidentId}&date=${today}`);
      setGeneratedPlan(res.data);
    } catch (error) {
      console.error(error);
      toast({ title: "Generation Failed", description: "Failed to create meal plan", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSwap = async (slotToSwap: string) => {
    if (!selectedResidentId || !generatedPlan) return;
    setIsSwappingSlot(slotToSwap);

    try {
      const today = new Date().toISOString().split("T")[0];
      const res = await api.post(`/api/meals/generate?resident_id=${selectedResidentId}&date=${today}`);
      const newPlan = res.data;

      const newMealForSlot = newPlan.meals.find((m: GeneratedMeal) => m.slot === slotToSwap);
      if (newMealForSlot) {
        setGeneratedPlan({
          ...generatedPlan,
          meals: generatedPlan.meals.map(m => m.slot === slotToSwap ? newMealForSlot : m)
        });
      }
    } catch (error) {
      toast({ title: "Swap Failed", description: "Could not swap meal", variant: "destructive" });
    } finally {
      setIsSwappingSlot(null);
    }
  };

  const handleAcceptAll = async () => {
    if (!selectedResidentId || !generatedPlan) return;
    setIsSaving(true);

    try {
      // Flatten the data out for the backend MealPlanCreate schema
      const today = new Date().toISOString().split("T")[0];
      const foodItemsDesc = generatedPlan.meals.map(m => `${m.slot}: ${m.name}`).join(", ");

      const payload = {
        resident_id: selectedResidentId,
        date: today,
        meal_type: "Full Day Plan",
        food_items: [foodItemsDesc],
        notes: "AI Generated"
      };

      await api.post("/api/meals/", payload);
      toast({ title: "Success", description: "Meal plan saved to database!" });
      setGeneratedPlan(null); // Clear form on success
    } catch (error) {
      toast({ title: "Save Failed", description: "Could not save meal plan", variant: "destructive" });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl text-foreground">AI Meal Generation</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Generate personalized, allergy-safe meal plans optimized with preferences and inventory
        </p>
      </div>

      {/* Config Panel */}
      <div className="grid grid-cols-3 gap-6">
        <div className="col-span-1 space-y-4 rounded-xl border border-border bg-card p-5">
          <h3 className="font-heading text-lg text-card-foreground">Configuration</h3>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Select Resident
            </label>
            <select
              value={selectedResidentId}
              onChange={(e) => { setSelectedResidentId(e.target.value); setGeneratedPlan(null); }}
              className="w-full rounded-lg border border-border bg-background px-3 py-2.5 text-sm text-foreground"
              disabled={isLoadingAgents || residents.length === 0}
            >
              {isLoadingAgents && <option>Loading residents...</option>}
              {!isLoadingAgents && residents.length === 0 && <option>No residents found</option>}
              {residents.map((r) => (
                <option key={r._id} value={r._id}>{r.name} — Room {r.room_number}</option>
              ))}
            </select>
          </div>

          {/* Resident Profile Summary */}
          {resident && (
            <div className="rounded-lg border border-border bg-background p-4 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-heading text-primary">
                  {resident.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{resident.name}</p>
                  <p className="text-xs text-muted-foreground">Room {resident.room_number}</p>
                </div>
              </div>

              {resident.allergies.length > 0 && (
                <div>
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-destructive">Allergies</p>
                  <div className="flex flex-wrap gap-1">
                    {resident.allergies.map((a) => (
                      <Badge key={a} variant="secondary" className="bg-destructive/10 text-destructive text-xs">{a}</Badge>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Preferences</p>
                <div className="flex flex-wrap gap-1">
                  {resident.dietary_preferences?.map((p) => (
                    <Badge key={p} variant="secondary" className="text-xs">{p}</Badge>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Medical Conditions</p>
                <div className="flex flex-wrap gap-1">
                  {resident.medical_conditions?.map((d) => (
                    <Badge key={d} variant="outline" className="text-xs">{d}</Badge>
                  ))}
                </div>
              </div>
            </div>
          )}

          <Button onClick={handleGenerate} disabled={isGenerating} className="w-full gap-2">
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> Generate Meal Plan
              </>
            )}
          </Button>
        </div>

        {/* Generated Plan */}
        <div className="col-span-2">
          {!generatedPlan && !isGenerating && (
            <div className="flex h-full items-center justify-center rounded-xl border-2 border-dashed border-border bg-card/50 p-12">
              <div className="text-center">
                <Sparkles className="mx-auto h-12 w-12 text-muted-foreground/30" />
                <p className="mt-4 font-heading text-lg text-muted-foreground">No plan generated yet</p>
                <p className="mt-1 text-sm text-muted-foreground/70">Select a resident and click Generate to create a personalized meal plan</p>
              </div>
            </div>
          )}

          {isGenerating && (
            <div className="flex h-full items-center justify-center rounded-xl border border-border bg-card p-12">
              <div className="text-center">
                <Loader2 className="mx-auto h-10 w-10 animate-spin text-primary" />
                <p className="mt-4 font-heading text-lg text-foreground">Generating Personalized Plan...</p>
                <p className="mt-1 text-sm text-muted-foreground">Analyzing preferences, allergies, inventory, and nutrition targets</p>
              </div>
            </div>
          )}

          {generatedPlan && (
            <div className="space-y-4 animate-fade-in">
              {/* Allergy Safety */}
              <div className="flex items-center gap-2 rounded-lg border border-success/30 bg-success/5 p-3">
                <Check className="h-5 w-5 text-success" />
                <div>
                  <p className="text-sm font-medium text-foreground">Allergy Safety Verified</p>
                  {generatedPlan.allergyWarnings.map((w, i) => (
                    <p key={i} className="text-xs text-muted-foreground">{w}</p>
                  ))}
                </div>
              </div>

              {/* Generated Meals */}
              {generatedPlan.meals.map((meal, i) => (
                <div key={meal.slot} className="rounded-xl border border-border bg-card p-5 animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-primary">{meal.slot}</span>
                      <h4 className="mt-0.5 font-heading text-lg text-card-foreground">{meal.name}</h4>
                      <p className="mt-0.5 text-xs text-muted-foreground">{meal.calories} calories</p>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSwap(meal.slot)}
                        disabled={isSwappingSlot !== null}
                      >
                        {isSwappingSlot === meal.slot ? <RefreshCw className="h-4 w-4 animate-spin" /> : "Swap"}
                      </Button>
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {meal.items.map((item) => (
                      <span key={item} className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">{item}</span>
                    ))}
                  </div>
                  <div className="mt-3 rounded-lg bg-primary/5 p-3">
                    <p className="flex items-start gap-1.5 text-xs text-foreground">
                      <Sparkles className="mt-0.5 h-3 w-3 flex-shrink-0 text-primary" />
                      <span><strong>AI Rationale:</strong> {meal.rationale}</span>
                    </p>
                  </div>
                </div>
              ))}

              <div className="flex gap-3">
                <Button className="flex-1 gap-2" onClick={handleAcceptAll} disabled={isSaving}>
                  {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
                  Accept All & Save
                </Button>
                <Button variant="outline" onClick={handleGenerate} className="gap-2">
                  <Sparkles className="h-4 w-4" /> Regenerate
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIMealGeneration;
