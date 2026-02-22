import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, Legend } from "recharts";
import { TrendingUp, Trash2, Heart, Utensils } from "lucide-react";

const satisfactionData = [
  { name: "Mon", score: 4.2 },
  { name: "Tue", score: 4.5 },
  { name: "Wed", score: 3.8 },
  { name: "Thu", score: 4.6 },
  { name: "Fri", score: 4.1 },
  { name: "Sat", score: 4.7 },
  { name: "Sun", score: 4.3 },
];

const wasteData = [
  { name: "None", value: 42, color: "hsl(152, 50%, 45%)" },
  { name: "Minimal", value: 28, color: "hsl(36, 90%, 55%)" },
  { name: "Moderate", value: 18, color: "hsl(36, 80%, 45%)" },
  { name: "Significant", value: 12, color: "hsl(0, 72%, 51%)" },
];

const nutritionData = [
  { day: "Mon", calories: 1410, protein: 68, target: 1600 },
  { day: "Tue", calories: 1510, protein: 72, target: 1600 },
  { day: "Wed", calories: 1610, protein: 65, target: 1600 },
  { day: "Thu", calories: 1410, protein: 70, target: 1600 },
  { day: "Fri", calories: 1490, protein: 74, target: 1600 },
];

const complianceData = [
  { name: "Fully Compliant", value: 4 },
  { name: "Minor Deviations", value: 1 },
  { name: "Needs Review", value: 1 },
];
const complianceColors = ["hsl(152, 50%, 45%)", "hsl(36, 90%, 55%)", "hsl(0, 72%, 51%)"];

const mealAcceptanceData = [
  { meal: "Oatmeal", acceptance: 92 },
  { meal: "Chicken Salad", acceptance: 88 },
  { meal: "Baked Salmon", acceptance: 78 },
  { meal: "Smoothie Bowl", acceptance: 95 },
  { meal: "Beef Stew", acceptance: 85 },
  { meal: "Fish Tacos", acceptance: 72 },
  { meal: "Pasta Primavera", acceptance: 90 },
];

const Reports = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl text-foreground">Reports & Analytics</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Nutritional compliance, satisfaction trends, waste tracking, and meal performance
        </p>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="rounded-xl border border-border bg-card p-4 animate-fade-in">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Heart className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium">Weekly Satisfaction</span>
          </div>
          <p className="mt-2 font-heading text-2xl text-foreground">4.3/5</p>
          <p className="text-xs text-success">↑ 0.2 vs last week</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 animate-fade-in" style={{ animationDelay: "0.05s" }}>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Trash2 className="h-4 w-4 text-warning" />
            <span className="text-xs font-medium">Food Waste</span>
          </div>
          <p className="mt-2 font-heading text-2xl text-foreground">12%</p>
          <p className="text-xs text-success">↓ 3% vs last week</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Utensils className="h-4 w-4 text-primary" />
            <span className="text-xs font-medium">Meals Served</span>
          </div>
          <p className="mt-2 font-heading text-2xl text-foreground">156</p>
          <p className="text-xs text-muted-foreground">This week</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 animate-fade-in" style={{ animationDelay: "0.15s" }}>
          <div className="flex items-center gap-2 text-muted-foreground">
            <TrendingUp className="h-4 w-4 text-success" />
            <span className="text-xs font-medium">Dietary Compliance</span>
          </div>
          <p className="mt-2 font-heading text-2xl text-foreground">94%</p>
          <p className="text-xs text-success">↑ 2% vs last week</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Satisfaction Trend */}
        <div className="rounded-xl border border-border bg-card p-5 animate-fade-in" style={{ animationDelay: "0.1s" }}>
          <h3 className="font-heading text-lg text-card-foreground">Satisfaction Trend</h3>
          <p className="mb-4 text-xs text-muted-foreground">Average daily rating this week</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={satisfactionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 15%, 88%)" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} stroke="hsl(160, 10%, 45%)" />
              <YAxis domain={[0, 5]} tick={{ fontSize: 11 }} stroke="hsl(160, 10%, 45%)" />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(40, 15%, 88%)", fontSize: 12 }} />
              <Line type="monotone" dataKey="score" stroke="hsl(152, 35%, 38%)" strokeWidth={2.5} dot={{ fill: "hsl(152, 35%, 38%)", r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Waste Distribution */}
        <div className="rounded-xl border border-border bg-card p-5 animate-fade-in" style={{ animationDelay: "0.15s" }}>
          <h3 className="font-heading text-lg text-card-foreground">Waste Distribution</h3>
          <p className="mb-4 text-xs text-muted-foreground">Food waste breakdown this week</p>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="50%" height={220}>
              <PieChart>
                <Pie data={wasteData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={4} dataKey="value">
                  {wasteData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(40, 15%, 88%)", fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2">
              {wasteData.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs text-foreground">{item.name}</span>
                  <span className="text-xs font-medium text-muted-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Nutrition vs Target */}
        <div className="rounded-xl border border-border bg-card p-5 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <h3 className="font-heading text-lg text-card-foreground">Daily Calories vs Target</h3>
          <p className="mb-4 text-xs text-muted-foreground">Average caloric intake per day</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={nutritionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 15%, 88%)" />
              <XAxis dataKey="day" tick={{ fontSize: 11 }} stroke="hsl(160, 10%, 45%)" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(160, 10%, 45%)" />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(40, 15%, 88%)", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="calories" fill="hsl(152, 35%, 38%)" radius={[4, 4, 0, 0]} name="Actual" />
              <Bar dataKey="target" fill="hsl(40, 15%, 88%)" radius={[4, 4, 0, 0]} name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Meal Acceptance Rates */}
        <div className="rounded-xl border border-border bg-card p-5 animate-fade-in" style={{ animationDelay: "0.25s" }}>
          <h3 className="font-heading text-lg text-card-foreground">Meal Acceptance Rates</h3>
          <p className="mb-4 text-xs text-muted-foreground">Percentage of residents who accepted each meal</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={mealAcceptanceData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(40, 15%, 88%)" />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} stroke="hsl(160, 10%, 45%)" />
              <YAxis dataKey="meal" type="category" tick={{ fontSize: 10 }} width={100} stroke="hsl(160, 10%, 45%)" />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid hsl(40, 15%, 88%)", fontSize: 12 }} formatter={(value: number) => `${value}%`} />
              <Bar dataKey="acceptance" fill="hsl(36, 80%, 56%)" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Dietary Compliance by Resident */}
      <div className="rounded-xl border border-border bg-card p-5 animate-fade-in" style={{ animationDelay: "0.3s" }}>
        <h3 className="font-heading text-lg text-card-foreground">Dietary Compliance by Resident</h3>
        <p className="mb-4 text-xs text-muted-foreground">How well each resident's meals align with their dietary restrictions</p>
        <div className="flex items-center gap-8">
          <ResponsiveContainer width={200} height={200}>
            <PieChart>
              <Pie data={complianceData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({ name, value }) => `${value}`}>
                {complianceData.map((_, index) => (
                  <Cell key={index} fill={complianceColors[index]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: "8px", fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex-1 space-y-2">
            {complianceData.map((item, i) => (
              <div key={item.name} className="flex items-center justify-between rounded-lg border border-border p-3">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full" style={{ backgroundColor: complianceColors[i] }} />
                  <span className="text-sm font-medium text-foreground">{item.name}</span>
                </div>
                <span className="text-sm font-heading text-foreground">{item.value} residents</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
