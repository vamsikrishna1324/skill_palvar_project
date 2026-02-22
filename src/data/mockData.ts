export interface Resident {
  id: string;
  name: string;
  room: string;
  allergies: string[];
  preferences: string[];
  dietaryRestrictions: string[];
  satisfaction: number;
  avatar: string;
}

export interface MealPlan {
  id: string;
  day: string;
  breakfast: MealItem;
  lunch: MealItem;
  dinner: MealItem;
  snack: MealItem;
}

export interface MealItem {
  name: string;
  items: string[];
  calories: number;
  allergens: string[];
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  expiryDate: string;
  status: "sufficient" | "low" | "critical";
}

export interface FoodItem {
  id: string;
  name: string;
  category: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  allergens: string[];
  unit: string;
  isAvailable: boolean;
}

export interface CycleMenu {
  id: string;
  name: string;
  weeks: number;
  currentWeek: number;
  status: "active" | "draft" | "archived";
  startDate: string;
  meals: { week: number; day: string; slot: string; mealName: string }[];
}

export interface ServiceLog {
  id: string;
  date: string;
  mealSlot: "breakfast" | "lunch" | "dinner" | "snack";
  residentId: string;
  residentName: string;
  mealServed: string;
  status: "served" | "skipped" | "substituted" | "refused";
  satisfaction: number;
  waste: "none" | "minimal" | "moderate" | "significant";
  notes: string;
}

export const residents: Resident[] = [
  { id: "1", name: "Margaret Thompson", room: "101A", allergies: ["Gluten"], preferences: ["Soft foods", "Warm beverages"], dietaryRestrictions: ["Low sodium"], satisfaction: 4, avatar: "MT" },
  { id: "2", name: "Robert Chen", room: "102B", allergies: ["Dairy", "Nuts"], preferences: ["Asian cuisine", "Rice dishes"], dietaryRestrictions: ["Diabetic"], satisfaction: 5, avatar: "RC" },
  { id: "3", name: "Eleanor Davis", room: "103A", allergies: [], preferences: ["Salads", "Fresh fruit"], dietaryRestrictions: ["Vegetarian"], satisfaction: 4, avatar: "ED" },
  { id: "4", name: "James Wilson", room: "104B", allergies: ["Shellfish"], preferences: ["Hearty meals", "Soups"], dietaryRestrictions: ["Heart-healthy"], satisfaction: 3, avatar: "JW" },
  { id: "5", name: "Patricia Garcia", room: "105A", allergies: ["Soy"], preferences: ["Mediterranean"], dietaryRestrictions: ["Low cholesterol"], satisfaction: 5, avatar: "PG" },
  { id: "6", name: "William Brown", room: "106B", allergies: ["Eggs"], preferences: ["Traditional American"], dietaryRestrictions: ["Renal diet"], satisfaction: 4, avatar: "WB" },
];

export const weeklyMealPlan: MealPlan[] = [
  { id: "1", day: "Monday", breakfast: { name: "Oatmeal & Berries", items: ["Steel-cut oats", "Mixed berries", "Honey", "Almond milk"], calories: 320, allergens: ["Nuts"] }, lunch: { name: "Grilled Chicken Salad", items: ["Chicken breast", "Mixed greens", "Tomatoes", "Vinaigrette"], calories: 450, allergens: [] }, dinner: { name: "Baked Salmon", items: ["Salmon fillet", "Roasted vegetables", "Brown rice"], calories: 520, allergens: ["Fish"] }, snack: { name: "Fruit Cup", items: ["Seasonal fruit mix"], calories: 120, allergens: [] } },
  { id: "2", day: "Tuesday", breakfast: { name: "Scrambled Eggs", items: ["Eggs", "Whole wheat toast", "Fresh juice"], calories: 380, allergens: ["Eggs", "Gluten"] }, lunch: { name: "Minestrone Soup", items: ["Mixed vegetables", "Pasta", "Herbs", "Bread roll"], calories: 390, allergens: ["Gluten"] }, dinner: { name: "Herb Roasted Chicken", items: ["Chicken thigh", "Mashed potatoes", "Steamed broccoli"], calories: 560, allergens: [] }, snack: { name: "Yogurt Parfait", items: ["Greek yogurt", "Granola", "Honey"], calories: 180, allergens: ["Dairy", "Gluten"] } },
  { id: "3", day: "Wednesday", breakfast: { name: "Pancakes", items: ["Buttermilk pancakes", "Maple syrup", "Banana"], calories: 410, allergens: ["Gluten", "Dairy", "Eggs"] }, lunch: { name: "Turkey Wrap", items: ["Turkey breast", "Whole wheat wrap", "Lettuce", "Tomato"], calories: 420, allergens: ["Gluten"] }, dinner: { name: "Beef Stew", items: ["Beef chunks", "Potatoes", "Carrots", "Peas"], calories: 580, allergens: [] }, snack: { name: "Cheese & Crackers", items: ["Cheddar cheese", "Whole grain crackers"], calories: 200, allergens: ["Dairy", "Gluten"] } },
  { id: "4", day: "Thursday", breakfast: { name: "Smoothie Bowl", items: ["Banana", "Spinach", "Protein powder", "Chia seeds"], calories: 290, allergens: [] }, lunch: { name: "Fish Tacos", items: ["Cod fillet", "Corn tortillas", "Cabbage slaw"], calories: 440, allergens: ["Fish"] }, dinner: { name: "Pasta Primavera", items: ["Penne pasta", "Seasonal vegetables", "Olive oil", "Parmesan"], calories: 490, allergens: ["Gluten", "Dairy"] }, snack: { name: "Apple Slices & PB", items: ["Apple", "Peanut butter"], calories: 190, allergens: ["Nuts"] } },
  { id: "5", day: "Friday", breakfast: { name: "French Toast", items: ["Brioche bread", "Cinnamon", "Fresh berries"], calories: 370, allergens: ["Gluten", "Eggs", "Dairy"] }, lunch: { name: "Lentil Soup", items: ["Red lentils", "Tomatoes", "Spices", "Naan bread"], calories: 360, allergens: ["Gluten"] }, dinner: { name: "Grilled Pork Chops", items: ["Pork chop", "Sweet potato", "Green beans"], calories: 540, allergens: [] }, snack: { name: "Trail Mix", items: ["Mixed nuts", "Dried fruit", "Dark chocolate"], calories: 220, allergens: ["Nuts", "Dairy"] } },
];

export const inventoryItems: InventoryItem[] = [
  { id: "1", name: "Chicken Breast", category: "Protein", quantity: 25, unit: "lbs", expiryDate: "2026-02-28", status: "sufficient" },
  { id: "2", name: "Salmon Fillet", category: "Protein", quantity: 8, unit: "lbs", expiryDate: "2026-02-24", status: "low" },
  { id: "3", name: "Brown Rice", category: "Grains", quantity: 40, unit: "lbs", expiryDate: "2026-06-15", status: "sufficient" },
  { id: "4", name: "Mixed Greens", category: "Produce", quantity: 5, unit: "lbs", expiryDate: "2026-02-23", status: "low" },
  { id: "5", name: "Whole Wheat Bread", category: "Grains", quantity: 12, unit: "loaves", expiryDate: "2026-02-25", status: "sufficient" },
  { id: "6", name: "Eggs", category: "Dairy", quantity: 3, unit: "dozen", expiryDate: "2026-03-05", status: "critical" },
  { id: "7", name: "Greek Yogurt", category: "Dairy", quantity: 20, unit: "cups", expiryDate: "2026-02-27", status: "sufficient" },
  { id: "8", name: "Bananas", category: "Produce", quantity: 2, unit: "bunches", expiryDate: "2026-02-23", status: "critical" },
  { id: "9", name: "Olive Oil", category: "Pantry", quantity: 4, unit: "bottles", expiryDate: "2026-12-01", status: "sufficient" },
  { id: "10", name: "Almond Milk", category: "Dairy Alt", quantity: 6, unit: "cartons", expiryDate: "2026-03-10", status: "low" },
];

export const foodItems: FoodItem[] = [
  { id: "1", name: "Chicken Breast", category: "Protein", calories: 165, protein: 31, carbs: 0, fat: 3.6, fiber: 0, allergens: [], unit: "100g", isAvailable: true },
  { id: "2", name: "Salmon Fillet", category: "Protein", calories: 208, protein: 20, carbs: 0, fat: 13, fiber: 0, allergens: ["Fish"], unit: "100g", isAvailable: true },
  { id: "3", name: "Brown Rice", category: "Grains", calories: 123, protein: 2.7, carbs: 26, fat: 1, fiber: 1.8, allergens: [], unit: "100g", isAvailable: true },
  { id: "4", name: "Oatmeal", category: "Grains", calories: 68, protein: 2.4, carbs: 12, fat: 1.4, fiber: 1.7, allergens: ["Gluten"], unit: "100g", isAvailable: true },
  { id: "5", name: "Mixed Greens", category: "Produce", calories: 20, protein: 1.5, carbs: 3.5, fat: 0.3, fiber: 2, allergens: [], unit: "100g", isAvailable: true },
  { id: "6", name: "Greek Yogurt", category: "Dairy", calories: 59, protein: 10, carbs: 3.6, fat: 0.7, fiber: 0, allergens: ["Dairy"], unit: "100g", isAvailable: true },
  { id: "7", name: "Whole Wheat Bread", category: "Grains", calories: 247, protein: 13, carbs: 41, fat: 3.4, fiber: 7, allergens: ["Gluten"], unit: "100g", isAvailable: true },
  { id: "8", name: "Eggs", category: "Protein", calories: 155, protein: 13, carbs: 1.1, fat: 11, fiber: 0, allergens: ["Eggs"], unit: "100g", isAvailable: true },
  { id: "9", name: "Banana", category: "Produce", calories: 89, protein: 1.1, carbs: 23, fat: 0.3, fiber: 2.6, allergens: [], unit: "100g", isAvailable: true },
  { id: "10", name: "Peanut Butter", category: "Pantry", calories: 588, protein: 25, carbs: 20, fat: 50, fiber: 6, allergens: ["Nuts"], unit: "100g", isAvailable: true },
  { id: "11", name: "Tofu", category: "Protein", calories: 76, protein: 8, carbs: 1.9, fat: 4.8, fiber: 0.3, allergens: ["Soy"], unit: "100g", isAvailable: true },
  { id: "12", name: "Sweet Potato", category: "Produce", calories: 86, protein: 1.6, carbs: 20, fat: 0.1, fiber: 3, allergens: [], unit: "100g", isAvailable: true },
  { id: "13", name: "Cod Fillet", category: "Protein", calories: 82, protein: 18, carbs: 0, fat: 0.7, fiber: 0, allergens: ["Fish"], unit: "100g", isAvailable: true },
  { id: "14", name: "Cheddar Cheese", category: "Dairy", calories: 403, protein: 25, carbs: 1.3, fat: 33, fiber: 0, allergens: ["Dairy"], unit: "100g", isAvailable: false },
  { id: "15", name: "Lentils", category: "Legumes", calories: 116, protein: 9, carbs: 20, fat: 0.4, fiber: 8, allergens: [], unit: "100g", isAvailable: true },
];

export const cycleMenus: CycleMenu[] = [
  {
    id: "1", name: "Spring Cycle Menu", weeks: 3, currentWeek: 2, status: "active", startDate: "2026-02-10",
    meals: [
      { week: 1, day: "Monday", slot: "breakfast", mealName: "Oatmeal & Berries" },
      { week: 1, day: "Monday", slot: "lunch", mealName: "Grilled Chicken Salad" },
      { week: 1, day: "Monday", slot: "dinner", mealName: "Baked Salmon" },
      { week: 1, day: "Tuesday", slot: "breakfast", mealName: "Scrambled Eggs" },
      { week: 1, day: "Tuesday", slot: "lunch", mealName: "Minestrone Soup" },
      { week: 1, day: "Tuesday", slot: "dinner", mealName: "Herb Roasted Chicken" },
      { week: 2, day: "Monday", slot: "breakfast", mealName: "Smoothie Bowl" },
      { week: 2, day: "Monday", slot: "lunch", mealName: "Fish Tacos" },
      { week: 2, day: "Monday", slot: "dinner", mealName: "Pasta Primavera" },
    ],
  },
  {
    id: "2", name: "Winter Comfort Menu", weeks: 2, currentWeek: 1, status: "draft", startDate: "2026-03-01",
    meals: [
      { week: 1, day: "Monday", slot: "breakfast", mealName: "Pancakes" },
      { week: 1, day: "Monday", slot: "lunch", mealName: "Beef Stew" },
      { week: 1, day: "Monday", slot: "dinner", mealName: "Grilled Pork Chops" },
    ],
  },
  {
    id: "3", name: "Summer Light Menu", weeks: 4, currentWeek: 1, status: "archived", startDate: "2025-06-01",
    meals: [],
  },
];

export const serviceLogs: ServiceLog[] = [
  { id: "1", date: "2026-02-21", mealSlot: "breakfast", residentId: "1", residentName: "Margaret Thompson", mealServed: "Oatmeal & Berries", status: "served", satisfaction: 4, waste: "minimal", notes: "Enjoyed the berries" },
  { id: "2", date: "2026-02-21", mealSlot: "breakfast", residentId: "2", residentName: "Robert Chen", mealServed: "Smoothie Bowl", status: "substituted", satisfaction: 5, waste: "none", notes: "Substituted due to nut allergy in oatmeal" },
  { id: "3", date: "2026-02-21", mealSlot: "breakfast", residentId: "3", residentName: "Eleanor Davis", mealServed: "Oatmeal & Berries", status: "served", satisfaction: 4, waste: "none", notes: "" },
  { id: "4", date: "2026-02-21", mealSlot: "breakfast", residentId: "4", residentName: "James Wilson", mealServed: "Scrambled Eggs", status: "served", satisfaction: 3, waste: "moderate", notes: "Said eggs were too dry" },
  { id: "5", date: "2026-02-21", mealSlot: "lunch", residentId: "1", residentName: "Margaret Thompson", mealServed: "Grilled Chicken Salad", status: "served", satisfaction: 5, waste: "none", notes: "Loved the dressing" },
  { id: "6", date: "2026-02-21", mealSlot: "lunch", residentId: "2", residentName: "Robert Chen", mealServed: "Grilled Chicken Salad", status: "served", satisfaction: 4, waste: "minimal", notes: "" },
  { id: "7", date: "2026-02-21", mealSlot: "lunch", residentId: "5", residentName: "Patricia Garcia", mealServed: "Lentil Soup", status: "served", satisfaction: 5, waste: "none", notes: "Perfect seasoning" },
  { id: "8", date: "2026-02-21", mealSlot: "dinner", residentId: "1", residentName: "Margaret Thompson", mealServed: "Baked Salmon", status: "refused", satisfaction: 1, waste: "significant", notes: "Not feeling well" },
  { id: "9", date: "2026-02-20", mealSlot: "breakfast", residentId: "1", residentName: "Margaret Thompson", mealServed: "French Toast", status: "skipped", satisfaction: 0, waste: "none", notes: "Was at doctor appointment" },
  { id: "10", date: "2026-02-20", mealSlot: "lunch", residentId: "3", residentName: "Eleanor Davis", mealServed: "Turkey Wrap", status: "substituted", satisfaction: 4, waste: "minimal", notes: "Vegetarian wrap provided" },
  { id: "11", date: "2026-02-20", mealSlot: "dinner", residentId: "6", residentName: "William Brown", mealServed: "Herb Roasted Chicken", status: "served", satisfaction: 5, waste: "none", notes: "" },
  { id: "12", date: "2026-02-20", mealSlot: "dinner", residentId: "4", residentName: "James Wilson", mealServed: "Beef Stew", status: "served", satisfaction: 4, waste: "minimal", notes: "Asked for extra bread" },
];
