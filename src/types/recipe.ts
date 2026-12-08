export type BudgetLevel = 'خیلی اقتصادی' | 'اقتصادی' | 'متوسط' | 'آزاد';
export type DifficultyLevel = 'آسان' | 'متوسط' | 'سخت';
export type TimeOption =
  | 'زیر ۱۵ دقیقه'
  | 'زیر ۳۰ دقیقه'
  | 'زیر ۴۵ دقیقه'
  | 'زیر ۶۰ دقیقه'
  | 'مهم نیست';

export type SortOption = 'best_match' | 'fastest' | 'cheapest';

export type PageView = 'home' | 'favorites' | 'about';

export interface IngredientItem {
  name: string;
  amount: string;
}

export interface Recipe {
  id: number;
  name: string;
  category: string;
  mainIngredients: string[];
  optionalIngredients: string[];
  timeMinutes: number;
  budgetLevel: BudgetLevel;
  difficulty: DifficultyLevel;
  baseServings: number;
  ingredients: IngredientItem[];
  steps: string[];
  economicTip: string;
  substitutes: string[];
  isVegetarian?: boolean;
  isStudentFriendly?: boolean;
  isKidFriendly?: boolean;
}

export interface ScoredRecipe extends Recipe {
  score: number;
  matchPercentage: number;
  availableIngredients: string[];
  missingIngredients: string[];
  hasMajorityMain: boolean;
}

export interface FilterState {
  selectedTime: TimeOption;
  selectedBudget: BudgetLevel;
  servings: number;
  vegetarianOnly: boolean;
  studentFriendlyOnly: boolean;
  kidFriendlyOnly: boolean;
  sortBy: SortOption;
  searchQuery: string;
}
