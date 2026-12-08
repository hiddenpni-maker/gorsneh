import { NutritionUnitOption, Recipe } from '../types/recipe';

export interface ComputedNutrition {
  weightGrams: number;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  proteinPct: number;
  carbsPct: number;
  fatPct: number;
  dailyCaloriesPct: number;
  dailyProteinPct: number;
  dailyCarbsPct: number;
  dailyFatPct: number;
}

export function getNutritionUnitsForRecipe(
  recipe: Recipe
): NutritionUnitOption[] {
  const units: NutritionUnitOption[] = [
    {
      id: 'serving',
      labelFa: `هر پرس (${recipe.servingWeightGrams} گرم)`,
      labelEn: `Per Serving (${recipe.servingWeightGrams}g)`,
      grams: recipe.servingWeightGrams,
    },
    {
      id: '100g',
      labelFa: 'هر ۱۰۰ گرم',
      labelEn: 'Per 100g',
      grams: 100,
    },
    {
      id: 'tbsp',
      labelFa: 'هر قاشق غذاخوری (۱۵ گرم)',
      labelEn: 'Per Tablespoon (15g)',
      grams: 15,
    },
    {
      id: 'cup',
      labelFa: 'هر پیمانه / لیوان (۲۰۰ گرم)',
      labelEn: 'Per Cup (200g)',
      grams: 200,
    },
    {
      id: 'gram',
      labelFa: 'هر ۱ گرم',
      labelEn: 'Per 1 Gram',
      grams: 1,
    },
  ];

  if (recipe.customUnit) {
    units.splice(1, 0, recipe.customUnit);
  }

  return units;
}

export function calculateNutrition(
  recipe: Recipe,
  unitGrams: number,
  quantity: number
): ComputedNutrition {
  const safeQty = Math.max(0.25, quantity);
  const weightGrams = Math.round(unitGrams * safeQty * 10) / 10;
  const factor = weightGrams / 100;

  const calories = Math.round(recipe.nutritionPer100g.calories * factor);
  const protein = Math.round(recipe.nutritionPer100g.protein * factor * 10) / 10;
  const carbs = Math.round(recipe.nutritionPer100g.carbs * factor * 10) / 10;
  const fat = Math.round(recipe.nutritionPer100g.fat * factor * 10) / 10;
  const fiber = Math.round(recipe.nutritionPer100g.fiber * factor * 10) / 10;

  // Macro caloric share: Protein = 4 kcal/g, Carbs = 4 kcal/g, Fat = 9 kcal/g
  const proteinKcal = protein * 4;
  const carbsKcal = carbs * 4;
  const fatKcal = fat * 9;
  const totalMacroKcal = proteinKcal + carbsKcal + fatKcal;

  const proteinPct =
    totalMacroKcal > 0 ? Math.round((proteinKcal / totalMacroKcal) * 100) : 0;
  const carbsPct =
    totalMacroKcal > 0 ? Math.round((carbsKcal / totalMacroKcal) * 100) : 0;
  const fatPct =
    totalMacroKcal > 0
      ? Math.max(0, 100 - proteinPct - carbsPct)
      : 0;

  // % Daily Values based on 2000 kcal reference diet
  const dailyCaloriesPct = Math.min(100, Math.round((calories / 2000) * 100));
  const dailyProteinPct = Math.min(100, Math.round((protein / 50) * 100));
  const dailyCarbsPct = Math.min(100, Math.round((carbs / 275) * 100));
  const dailyFatPct = Math.min(100, Math.round((fat / 70) * 100));

  return {
    weightGrams,
    calories,
    protein,
    carbs,
    fat,
    fiber,
    proteinPct,
    carbsPct,
    fatPct,
    dailyCaloriesPct,
    dailyProteinPct,
    dailyCarbsPct,
    dailyFatPct,
  };
}
