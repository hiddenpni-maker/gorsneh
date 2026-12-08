import {
  BudgetLevel,
  FilterState,
  Recipe,
  ScoredRecipe,
  TimeOption,
} from '../types/recipe';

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

export function toPersianDigits(input: string | number): string {
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(input).replace(/\d/g, (digit) => persianDigits[Number(digit)]);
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
  targetServings: number
): string {
  if (baseServings === targetServings || baseServings <= 0) {
    return toPersianDigits(amount);
  }

  const ratio = targetServings / baseServings;
  const englishAmount = toEnglishDigits(amount);

  // Handle fractions like 1/2
  const fractionMatch = englishAmount.match(/(\d+)\s*\/\s*(\d+)/);
  if (fractionMatch) {
    const num = Number(fractionMatch[1]);
    const den = Number(fractionMatch[2]);
    if (den !== 0) {
      const scaled = Math.round(((num / den) * ratio) * 10) / 10;
      const formatted = Number.isInteger(scaled)
        ? String(scaled)
        : String(scaled).replace('.', '/');
      return toPersianDigits(
        englishAmount.replace(fractionMatch[0], formatted)
      );
    }
  }

  // Scale numeric values in the string
  const scaledText = englishAmount.replace(/(\d+(?:\.\d+)?)/g, (match) => {
    const value = Number(match);
    if (Number.isNaN(value)) return match;
    const scaled = value * ratio;
    const rounded =
      scaled < 1
        ? Math.round(scaled * 4) / 4
        : Math.round(scaled * 2) / 2;
    return Number.isInteger(rounded) ? String(rounded) : String(rounded);
  });

  return toPersianDigits(scaledText);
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
  const allRecipeIngredients = Array.from(
    new Set([...recipe.mainIngredients, ...recipe.optionalIngredients])
  );

  let score = 0;
  let mainMatchedCount = 0;
  const availableIngredients: string[] = [];
  const missingIngredients: string[] = [];

  for (const ing of recipe.mainIngredients) {
    if (userSet.has(ing)) {
      score += 5;
      mainMatchedCount += 1;
      availableIngredients.push(ing);
    } else {
      missingIngredients.push(ing);
    }
  }

  for (const ing of recipe.optionalIngredients) {
    if (userSet.has(ing)) {
      score += 2;
      availableIngredients.push(ing);
    } else {
      missingIngredients.push(ing);
    }
  }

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

  const totalRequired = allRecipeIngredients.length;
  const matchPercentage =
    totalRequired > 0
      ? Math.round((availableIngredients.length / totalRequired) * 100)
      : 0;

  return {
    ...recipe,
    score,
    matchPercentage,
    availableIngredients,
    missingIngredients,
    hasMajorityMain,
  };
}

export function getRecommendedRecipes(
  recipes: Recipe[],
  selectedIngredients: string[],
  filters: FilterState,
  limit = 7
): ScoredRecipe[] {
  const query = filters.searchQuery.trim().toLowerCase();

  const filtered = recipes.filter((recipe) => {
    if (filters.vegetarianOnly && !recipe.isVegetarian) return false;
    if (filters.studentFriendlyOnly && !recipe.isStudentFriendly) return false;
    if (filters.kidFriendlyOnly && !recipe.isKidFriendly) return false;

    if (query) {
      const nameMatches = recipe.name.toLowerCase().includes(query);
      const categoryMatches = recipe.category.toLowerCase().includes(query);
      const ingredientMatches = [
        ...recipe.mainIngredients,
        ...recipe.optionalIngredients,
      ].some((ing) => ing.toLowerCase().includes(query));
      if (!nameMatches && !categoryMatches && !ingredientMatches) return false;
    }

    return true;
  });

  const scored = filtered.map((recipe) =>
    scoreRecipe(recipe, selectedIngredients, filters)
  );

  // Filter out completely irrelevant dishes when user has selected ingredients and no search query
  const relevant =
    selectedIngredients.length > 0 && !query
      ? scored.filter((item) => item.availableIngredients.length > 0)
      : scored;

  // Also ensure time/budget strictness only excludes if user has zero match AND doesn't fit?
  // Wait: the prompt says: if time/budget is compatible, +3 points; if >50% main ingredients missing, push lower.
  // And if no suitable food is found (e.g. strict tag filters + search, or 0 ingredient overlap), show empty state.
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

    // Default: best_match — demote recipes with <= 50% main ingredients
    if (a.hasMajorityMain !== b.hasMajorityMain) {
      return a.hasMajorityMain ? -1 : 1;
    }
    if (b.score !== a.score) return b.score - a.score;
    return b.matchPercentage - a.matchPercentage;
  });

  return relevant.slice(0, limit);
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
    recipes.length
  );
  if (candidates.length === 0) return null;
  const topPool = candidates.slice(0, Math.min(10, candidates.length));
  const randomIndex = Math.floor(Math.random() * topPool.length);
  return topPool[randomIndex];
}
