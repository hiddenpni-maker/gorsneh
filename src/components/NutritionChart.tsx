import { useMemo, useState } from 'react';
import { Flame, Activity, Minus, Plus } from 'lucide-react';
import { Language, Recipe, ThemeMode } from '../types/recipe';
import {
  calculateNutrition,
  getNutritionUnitsForRecipe,
} from '../utils/nutritionCalculator';
import { formatDigits } from '../utils/recommendationEngine';
import { UI_TEXT } from '../i18n/translations';

interface NutritionChartProps {
  recipe: Recipe;
  lang: Language;
  theme: ThemeMode;
}

export function NutritionChart({ recipe, lang, theme }: NutritionChartProps) {
  const t = UI_TEXT[lang];
  const isTraditional = theme === 'traditional';

  const unitOptions = useMemo(() => getNutritionUnitsForRecipe(recipe), [recipe]);
  const [selectedUnitId, setSelectedUnitId] = useState<string>('serving');
  const [quantity, setQuantity] = useState<number>(1);

  const selectedUnit =
    unitOptions.find((u) => u.id === selectedUnitId) ?? unitOptions[0];

  const stats = useMemo(
    () => calculateNutrition(recipe, selectedUnit.grams, quantity),
    [recipe, selectedUnit.grams, quantity]
  );

  // SVG Donut geometry
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const proteinLen = (stats.proteinPct / 100) * circumference;
  const carbsLen = (stats.carbsPct / 100) * circumference;
  const fatLen = (stats.fatPct / 100) * circumference;

  const stepAmount = selectedUnit.id === 'gram' ? 25 : 0.5;
  const minQty = selectedUnit.id === 'gram' ? 10 : 0.5;

  const handleUnitChange = (newId: string) => {
    setSelectedUnitId(newId);
    setQuantity(newId === 'gram' ? 100 : 1);
  };

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 space-y-4 ${
        isTraditional
          ? 'bg-[#fbf7ef] border-[#d9822b]/35'
          : 'bg-stone-50 border-stone-200'
      }`}
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3
          className={`text-sm font-extrabold flex items-center gap-2 ${
            isTraditional ? 'text-[#0d5c63]' : 'text-stone-900'
          }`}
        >
          <Activity className="w-4 h-4 text-orange-500" />
          <span>{t.nutritionTitle}</span>
        </h3>
        <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white border border-stone-200 text-stone-600">
          {t.nutritionWeightLabel} {formatDigits(stats.weightGrams, lang)}{' '}
          {t.grams}
        </span>
      </div>

      {/* Unit Selector + Quantity Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
        <div className="sm:col-span-7">
          <label className="block text-xs font-semibold text-stone-600 mb-1.5">
            {t.nutritionUnitLabel}
          </label>
          <select
            value={selectedUnitId}
            onChange={(e) => handleUnitChange(e.target.value)}
            className="w-full text-xs sm:text-sm bg-white border border-stone-300 rounded-xl px-3 py-2 text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            {unitOptions.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {lang === 'fa' ? formatDigits(unit.labelFa, 'fa') : unit.labelEn}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-5">
          <label className="block text-xs font-semibold text-stone-600 mb-1.5">
            {t.nutritionQtyLabel}
          </label>
          <div className="flex items-center gap-1.5 bg-white border border-stone-300 rounded-xl p-1">
            <button
              type="button"
              onClick={() =>
                setQuantity((q) => Math.max(minQty, Math.round((q - stepAmount) * 10) / 10))
              }
              className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-700"
              aria-label="decrease"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <input
              type="number"
              min={minQty}
              step={stepAmount}
              value={quantity}
              onChange={(e) => {
                const v = parseFloat(e.target.value);
                if (!Number.isNaN(v) && v > 0) setQuantity(v);
              }}
              className="w-full text-center text-sm font-bold text-stone-800 focus:outline-none bg-transparent"
            />
            <button
              type="button"
              onClick={() =>
                setQuantity((q) => Math.round((q + stepAmount) * 10) / 10)
              }
              className="p-1.5 rounded-lg hover:bg-stone-100 text-stone-700"
              aria-label="increase"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Chart + Macro Bars */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center pt-1">
        {/* SVG Donut Chart */}
        <div className="sm:col-span-5 flex flex-col items-center">
          <div className="relative w-36 h-36">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="#e7e5e4"
                strokeWidth="13"
              />
              {/* Protein segment */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="#0d9488"
                strokeWidth="13"
                strokeDasharray={`${proteinLen} ${circumference}`}
                strokeDashoffset={0}
              />
              {/* Carbs segment */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="#f59e0b"
                strokeWidth="13"
                strokeDasharray={`${carbsLen} ${circumference}`}
                strokeDashoffset={-proteinLen}
              />
              {/* Fat segment */}
              <circle
                cx="60"
                cy="60"
                r={radius}
                fill="none"
                stroke="#e11d48"
                strokeWidth="13"
                strokeDasharray={`${fatLen} ${circumference}`}
                strokeDashoffset={-(proteinLen + carbsLen)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <Flame className="w-4 h-4 text-orange-500 mb-0.5" />
              <span className="text-xl font-extrabold text-stone-900 leading-none">
                {formatDigits(stats.calories, lang)}
              </span>
              <span className="text-[11px] font-medium text-stone-500 mt-0.5">
                {t.kcal}
              </span>
            </div>
          </div>
          <p className="text-[11px] text-stone-500 mt-1 text-center">
            {t.macroDistribution}
          </p>
        </div>

        {/* Detailed Macro Progress Bars */}
        <div className="sm:col-span-7 space-y-3">
          {/* Protein */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-teal-700 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-teal-600 inline-block" />
                {t.protein}
              </span>
              <span className="font-bold text-stone-800">
                {formatDigits(stats.protein, lang)} {t.grams}{' '}
                <span className="text-stone-400 font-normal">
                  ({formatDigits(stats.proteinPct, lang)}%)
                </span>
              </span>
            </div>
            <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-600 rounded-full transition-all duration-300"
                style={{ width: `${stats.proteinPct}%` }}
              />
            </div>
          </div>

          {/* Carbs */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-amber-700 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
                {t.carbs}
              </span>
              <span className="font-bold text-stone-800">
                {formatDigits(stats.carbs, lang)} {t.grams}{' '}
                <span className="text-stone-400 font-normal">
                  ({formatDigits(stats.carbsPct, lang)}%)
                </span>
              </span>
            </div>
            <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-full transition-all duration-300"
                style={{ width: `${stats.carbsPct}%` }}
              />
            </div>
          </div>

          {/* Fat */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="font-bold text-rose-700 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-600 inline-block" />
                {t.fat}
              </span>
              <span className="font-bold text-stone-800">
                {formatDigits(stats.fat, lang)} {t.grams}{' '}
                <span className="text-stone-400 font-normal">
                  ({formatDigits(stats.fatPct, lang)}%)
                </span>
              </span>
            </div>
            <div className="w-full h-2 bg-stone-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-rose-600 rounded-full transition-all duration-300"
                style={{ width: `${stats.fatPct}%` }}
              />
            </div>
          </div>

          {/* Fiber & Daily Value Summary */}
          <div className="pt-2 border-t border-stone-200/80 flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-600">
            <span>
              <strong>{t.fiber}:</strong> {formatDigits(stats.fiber, lang)}{' '}
              {t.grams}
            </span>
            <span>
              <strong>DV ({t.calories}):</strong>{' '}
              {formatDigits(stats.dailyCaloriesPct, lang)}%
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-1 text-center pt-1">
        <p className="text-[11px] text-stone-500 font-medium">
          {t.dailyValueNote}
        </p>
        <p className="text-[11px] text-stone-400 leading-relaxed">
          {t.nutritionEstimateNote}
        </p>
      </div>
    </div>
  );
}
