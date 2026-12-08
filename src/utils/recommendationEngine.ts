import {
  BudgetLevel,
  FilterState,
  Language,
  Recipe,
  ScoredRecipe,
  TimeOption,
} from '../types/recipe';
import { translateIngredient } from '../i18n/translations';

const BUDGET_ORDER: Record<BudgetLevel, number> = {
  'خیلی اقتصادی': 1,
  اقتصادی: 2,
  متوسط: 3,
  آزاد: 4,
};

const TIME_LIMITS: Record<TimeOption, number | null> = {
  'زیر ۱۵ دقیقه': 15,
  'زیر ۳۰ دقیقه': 30,
  'زیر ۴۵ دقیقه': 45,
  'زیر ۶۰ دقیقه': 60,
  'مهم نیست': null,
};

/**
 * Core proteins that fundamentally define a meat/poultry/seafood dish.
 * If a user does NOT have a dish's core protein, it should never rank above
 * dishes they can actually cook right now.
 */
const CORE_PROTEIN_INGREDIENTS = new Set([
  'گوشت خورشتی',
  'گوشت چرخ‌کرده',
  'مرغ',
  'ماهی',
  'تن ماهی',
  'سوسیس',
  'کالباس',
]);

export function formatDigits(
  input: string | number,
  lang: Language = 'fa'
): string {
  const str = String(input);
  if (lang === 'en') {
    const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
    return str.replace(/[۰-۹]/g, (d) => String(persianDigits.indexOf(d)));
  }
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return str.replace(/\d/g, (digit) => persianDigits[Number(digit)]);
}

function toEnglishDigits(input: string): string {
  const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
  const arabicDigits = '٠١٢٣٤٥٦٧٨٩';
  return input
    .replace(/[۰-۹]/g, (d) => String(persianDigits.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(arabicDigits.indexOf(d)));
}

export function scaleIngredientAmount(
  amount: string,
  baseServings: number,
  targetServings: number,
  lang: Language = 'fa'
): string {
  if (baseServings === targetServings || baseServings <= 0) {
    return formatDigits(amount, lang);
  }

  const ratio = targetServings / baseServings;
  const englishAmount = toEnglishDigits(amount);

  const fractionMatch = englishAmount.match(/(\d+)\s*\/\s*(\d+)/);
  if (fractionMatch) {
    const num = Number(fractionMatch[1]);
    const den = Number(fractionMatch[2]);
    if (den !== 0) {
      const scaled = Math.round((num / den) * ratio * 10) / 10;
      const formatted = Number.isInteger(scaled)
        ? String(scaled)
        : String(scaled);
      return formatDigits(
        englishAmount.replace(fractionMatch[0], formatted),
        lang
      );
    }
  }

  const scaledText = englishAmount.replace(/(\d+(?:\.\d+)?)/g, (match) => {
    const value = Number(match);
    if (Number.isNaN(value)) return match;
    const scaled = value * ratio;
    const rounded =
      scaled < 1 ? Math.round(scaled * 4) / 4 : Math.round(scaled * 2) / 2;
    return Number.isInteger(rounded) ? String(rounded) : String(rounded);
  });

  return formatDigits(scaledText, lang);
}

export function isTimeCompatible(
  recipeMinutes: number,
  selectedTime: TimeOption
): boolean {
  const limit = TIME_LIMITS[selectedTime];
  if (limit === null) return true;
  return recipeMinutes <= limit;
}

export function isBudgetCompatible(
  recipeBudget: BudgetLevel,
  selectedBudget: BudgetLevel
): boolean {
  return BUDGET_ORDER[recipeBudget] <= BUDGET_ORDER[selectedBudget];
}

export function scoreRecipe(
  recipe: Recipe,
  selectedIngredients: string[],
  filters: FilterState
): ScoredRecipe {
  const userSet = new Set(selectedIngredients);

  let score = 0;
  let mainMatchedCount = 0;
  const availableIngredients: string[] = [];
  const missingMainIngredients: string[] = [];
  const missingOptionalIngredients: string[] = [];

  for (const ing of recipe.mainIngredients) {
    if (userSet.has(ing)) {
      score += 5;
      mainMatchedCount += 1;
      availableIngredients.push(ing);
    } else {
      missingMainIngredients.push(ing);
    }
  }

  for (const ing of recipe.optionalIngredients) {
    if (userSet.has(ing)) {
      score += 2;
      if (!availableIngredients.includes(ing)) {
        availableIngredients.push(ing);
      }
    } else if (!recipe.mainIngredients.includes(ing)) {
      missingOptionalIngredients.push(ing);
    }
  }

  const isReadyToCook =
    recipe.mainIngredients.length > 0 && missingMainIngredients.length === 0;

  const missingCoreProtein = missingMainIngredients.some((ing) =>
    CORE_PROTEIN_INGREDIENTS.has(ing)
  );

  // Reward recipes that can be cooked immediately without shopping
  if (isReadyToCook) {
    score += 12;
  }

  // Penalize missing core protein so meat/chicken dishes don't outrank cookable dishes
  if (missingCoreProtein) {
    score -= 10;
  }

  // Penalize each missing main ingredient
  score -= missingMainIngredients.length * 3;

  if (isTimeCompatible(recipe.timeMinutes, filters.selectedTime)) {
    score += 3;
  }

  if (isBudgetCompatible(recipe.budgetLevel, filters.selectedBudget)) {
    score += 3;
  }

  if (recipe.difficulty === 'آسان') {
    score += 1;
  }

  const mainRatio =
    recipe.mainIngredients.length > 0
      ? mainMatchedCount / recipe.mainIngredients.length
      : 1;
  const hasMajorityMain = mainRatio > 0.5;

  // Match percentage strictly reflects MAIN ingredients (never inflated by optional items)
  const matchPercentage =
    recipe.mainIngredients.length > 0
      ? Math.round((mainMatchedCount / recipe.mainIngredients.length) * 100)
      : 0;

  return {
    ...recipe,
    score,
    matchPercentage,
    availableIngredients,
    // missingIngredients contains ONLY missing main ingredients (truthful!)
    missingIngredients: missingMainIngredients,
    missingOptionalIngredients,
    hasMajorityMain,
    isReadyToCook,
    missingCoreProtein,
  };
}

export function getRecommendedRecipes(
  recipes: Recipe[],
  selectedIngredients: string[],
  filters: FilterState,
  limit = 12,
  browseAll = false
): ScoredRecipe[] {
  const query = filters.searchQuery.trim().toLowerCase();

  const filtered = recipes.filter((recipe) => {
    if (filters.vegetarianOnly && !recipe.isVegetarian) return false;
    if (filters.studentFriendlyOnly && !recipe.isStudentFriendly) return false;
    if (filters.kidFriendlyOnly && !recipe.isKidFriendly) return false;

    if (query) {
      const nameFa = recipe.name.toLowerCase().includes(query);
      const nameEn = recipe.nameEn.toLowerCase().includes(query);
      const catFa = recipe.category.toLowerCase().includes(query);
      const catEn = recipe.categoryEn.toLowerCase().includes(query);
      const ingMatch = [
        ...recipe.mainIngredients,
        ...recipe.optionalIngredients,
      ].some(
        (ing) =>
          ing.toLowerCase().includes(query) ||
          translateIngredient(ing, 'en').toLowerCase().includes(query)
      );
      if (!nameFa && !nameEn && !catFa && !catEn && !ingMatch) return false;
    }

    return true;
  });

  const scored = filtered.map((recipe) =>
    scoreRecipe(recipe, selectedIngredients, filters)
  );

  let relevant =
    !browseAll && selectedIngredients.length > 0 && !query
      ? scored.filter((item) => item.availableIngredients.length > 0)
      : scored;

  if (filters.onlyCookableNow && selectedIngredients.length > 0) {
    relevant = relevant.filter((item) => item.isReadyToCook);
  }

  relevant.sort((a, b) => {
    if (filters.sortBy === 'fastest') {
      if (a.timeMinutes !== b.timeMinutes) return a.timeMinutes - b.timeMinutes;
      return b.score - a.score;
    }
    if (filters.sortBy === 'cheapest') {
      const budgetDiff =
        BUDGET_ORDER[a.budgetLevel] - BUDGET_ORDER[b.budgetLevel];
      if (budgetDiff !== 0) return budgetDiff;
      return b.score - a.score;
    }
    if (filters.sortBy === 'lowest_cal') {
      const aCal = Math.round(
        (a.nutritionPer100g.calories * a.servingWeightGrams) / 100
      );
      const bCal = Math.round(
        (b.nutritionPer100g.calories * b.servingWeightGrams) / 100
      );
      if (aCal !== bCal) return aCal - bCal;
      return b.score - a.score;
    }

    // Best match:
    // 1. 100% cookable right now (0 missing main ingredients) first
    if (a.isReadyToCook !== b.isReadyToCook) {
      return a.isReadyToCook ? -1 : 1;
    }
    // 2. Dishes NOT missing a core protein (meat/chicken/fish) before those missing one
    if (a.missingCoreProtein !== b.missingCoreProtein) {
      return a.missingCoreProtein ? 1 : -1;
    }
    // 3. Majority of main ingredients present
    if (a.hasMajorityMain !== b.hasMajorityMain) {
      return a.hasMajorityMain ? -1 : 1;
    }
    // 4. Higher match percentage on main ingredients
    if (b.matchPercentage !== a.matchPercentage) {
      return b.matchPercentage - a.matchPercentage;
    }
    // 5. Fewer missing main ingredients
    if (a.missingIngredients.length !== b.missingIngredients.length) {
      return a.missingIngredients.length - b.missingIngredients.length;
    }
    return b.score - a.score;
  });

  return browseAll ? relevant : relevant.slice(0, limit);
}

export function pickRandomRecipe(
  recipes: Recipe[],
  selectedIngredients: string[],
  filters: FilterState
): ScoredRecipe | null {
  const candidates = getRecommendedRecipes(
    recipes,
    selectedIngredients,
    filters,
    recipes.length,
    selectedIngredients.length === 0
  );
  if (candidates.length === 0) return null;
  const topPool = candidates.slice(0, Math.min(15, candidates.length));
  const randomIndex = Math.floor(Math.random() * topPool.length);
  return topPool[randomIndex];
}
