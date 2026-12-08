export type Language = 'fa' | 'en';
export type ThemeMode = 'traditional' | 'modern';

export type BudgetLevel = 'خیلی اقتصادی' | 'اقتصادی' | 'متوسط' | 'آزاد';
export type DifficultyLevel = 'آسان' | 'متوسط' | 'سخت';
export type TimeOption =
  | 'زیر ۱۵ دقیقه'
  | 'زیر ۳۰ دقیقه'
  | 'زیر ۴۵ دقیقه'
  | 'زیر ۶۰ دقیقه'
  | 'مهم نیست';

export type SortOption = 'best_match' | 'fastest' | 'cheapest' | 'lowest_cal';

export type PageView = 'home' | 'favorites' | 'tips' | 'about';

export interface IngredientItem {
  name: string;
  nameEn?: string;
  amount: string;
  amountEn?: string;
}

export interface NutritionPer100g {
  calories: number; // kcal
  protein: number;  // grams
  carbs: number;    // grams
  fat: number;      // grams
  fiber: number;    // grams
}

export interface NutritionUnitOption {
  id: string;
  labelFa: string;
  labelEn: string;
  grams: number;
}

export interface Recipe {
  id: number;
  name: string;
  nameEn: string;
  category: string;
  categoryEn: string;
  mainIngredients: string[];
  optionalIngredients: string[];
  timeMinutes: number;
  prepMinutes: number;
  cookMinutes: number;
  budgetLevel: BudgetLevel;
  difficulty: DifficultyLevel;
  baseServings: number;
  servingWeightGrams: number;
  customUnit?: {
    id: string;
    labelFa: string;
    labelEn: string;
    grams: number;
  };
  nutritionPer100g: NutritionPer100g;
  ingredients: IngredientItem[];
  steps: string[];
  stepsEn: string[];
  chefNote?: string;
  chefNoteEn?: string;
  economicTip: string;
  economicTipEn: string;
  substitutes: string[];
  substitutesEn: string[];
  visualPalette: [string, string, string]; // Primary dish color, accent, garnish
  dishStyle: 'stew' | 'rice' | 'skillet' | 'soup' | 'kuku' | 'kebab' | 'sandwich' | 'pasta' | 'salad' | 'dip';
  isVegetarian?: boolean;
  isStudentFriendly?: boolean;
  isKidFriendly?: boolean;
}

export interface ScoredRecipe extends Recipe {
  score: number;
  matchPercentage: number;
  availableIngredients: string[];
  missingIngredients: string[];
  missingOptionalIngredients: string[];
  hasMajorityMain: boolean;
  isReadyToCook: boolean;
  missingCoreProtein: boolean;
}

export interface FilterState {
  selectedTime: TimeOption;
  selectedBudget: BudgetLevel;
  servings: number;
  vegetarianOnly: boolean;
  studentFriendlyOnly: boolean;
  kidFriendlyOnly: boolean;
  onlyCookableNow: boolean;
  sortBy: SortOption;
  searchQuery: string;
}

export interface CookingTip {
  id: number;
  categoryFa: string;
  categoryEn: string;
  titleFa: string;
  titleEn: string;
  contentFa: string;
  contentEn: string;
  proHackFa: string;
  proHackEn: string;
  readMinutes: number;
}
