import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import Dashboard from "./pages/Dashboard";
import Residents from "./pages/Residents";
import MealPlanner from "./pages/MealPlanner";
import Inventory from "./pages/Inventory";
import SettingsPage from "./pages/SettingsPage";
import FoodItems from "./pages/FoodItems";
import CycleMenus from "./pages/CycleMenus";
import MealServiceLog from "./pages/MealServiceLog";
import Reports from "./pages/Reports";
import AIMealGeneration from "./pages/AIMealGeneration";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/residents" element={<Residents />} />
            <Route path="/meal-planner" element={<MealPlanner />} />
            <Route path="/ai-meals" element={<AIMealGeneration />} />
            <Route path="/food-items" element={<FoodItems />} />
            <Route path="/cycle-menus" element={<CycleMenus />} />
            <Route path="/service-log" element={<MealServiceLog />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
