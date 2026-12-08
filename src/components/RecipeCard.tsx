import React from 'react';
import {
  Clock,
  Wallet,
  ChefHat,
  Heart,
  BookOpen,
  ShoppingCart,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { ScoredRecipe } from '../types/recipe';
import { toPersianDigits } from '../utils/recommendationEngine';

interface RecipeCardProps {
  recipe: ScoredRecipe;
  isFavorite: boolean;
  onToggleFavorite: (recipeId: number) => void;
  onOpenModal: (recipe: ScoredRecipe) => void;
  onOpenShoppingList: (recipe: ScoredRecipe) => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  isFavorite,
  onToggleFavorite,
  onOpenModal,
  onOpenShoppingList,
}) => {
  const allRequired = Array.from(
    new Set([...recipe.mainIngredients, ...recipe.optionalIngredients])
  );

  const matchBadgeColor =
    recipe.matchPercentage >= 75
      ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
      : recipe.matchPercentage >= 45
        ? 'bg-orange-100 text-orange-800 border-orange-200'
        : 'bg-stone-100 text-stone-700 border-stone-200';

  return (
    <article className="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between">
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <span className="inline-block text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md mb-1.5">
              {recipe.category}
            </span>
            <h3 className="text-lg font-extrabold text-stone-900 leading-snug">
              {recipe.name}
            </h3>
          </div>

          <span
            className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-xl border ${matchBadgeColor}`}
          >
            {toPersianDigits(recipe.matchPercentage)}٪ تطابق
          </span>
        </div>

        {/* Meta Badges */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-stone-600 mb-4">
          <span className="inline-flex items-center gap-1 bg-stone-100 px-2.5 py-1 rounded-lg">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            {toPersianDigits(recipe.timeMinutes)} دقیقه
          </span>
          <span className="inline-flex items-center gap-1 bg-stone-100 px-2.5 py-1 rounded-lg">
            <Wallet className="w-3.5 h-3.5 text-orange-500" />
            {recipe.budgetLevel}
          </span>
          <span className="inline-flex items-center gap-1 bg-stone-100 px-2.5 py-1 rounded-lg">
            <ChefHat className="w-3.5 h-3.5 text-stone-500" />
            {recipe.difficulty}
          </span>
        </div>

        {/* Match Progress Bar */}
        <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden mb-4">
          <div
            className="h-full bg-emerald-500 rounded-full transition-all duration-300"
            style={{ width: `${recipe.matchPercentage}%` }}
          />
        </div>

        {/* Ingredients breakdown */}
        <div className="space-y-2.5 text-xs mb-5">
          <div>
            <span className="font-semibold text-stone-700 block mb-1">
              مواد لازم:
            </span>
            <p className="text-stone-500 leading-relaxed">
              {allRequired.join('، ')}
            </p>
          </div>

          {recipe.availableIngredients.length > 0 && (
            <div className="flex items-start gap-1.5 text-emerald-700 bg-emerald-50/70 p-2 rounded-xl">
              <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold">مواد موجود: </span>
                <span>{recipe.availableIngredients.join('، ')}</span>
              </div>
            </div>
          )}

          {recipe.missingIngredients.length > 0 ? (
            <div className="flex items-start gap-1.5 text-orange-800 bg-orange-50/80 p-2 rounded-xl">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-orange-600" />
              <div>
                <span className="font-semibold">مواد کمبود: </span>
                <span>{recipe.missingIngredients.join('، ')}</span>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 text-emerald-800 bg-emerald-50 p-2 rounded-xl font-medium">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>همه مواد این غذا رو توی خونه داری!</span>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-3 border-t border-stone-100 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenModal(recipe)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            <span>دیدن دستور پخت</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(recipe.id)}
            aria-label={
              isFavorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'
            }
            title={
              isFavorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'
            }
            className={`inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl border text-xs font-semibold transition-colors ${
              isFavorite
                ? 'bg-rose-50 text-rose-600 border-rose-200 hover:bg-rose-100'
                : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`}
            />
            <span className="hidden sm:inline">
              {isFavorite ? 'ذخیره شد' : 'علاقه‌مندی'}
            </span>
          </button>
        </div>

        {recipe.missingIngredients.length > 0 && (
          <button
            type="button"
            onClick={() => onOpenShoppingList(recipe)}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-orange-50 hover:bg-orange-100 text-orange-700 border border-orange-200 text-xs font-semibold transition-colors"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>ساخت لیست خرید ({toPersianDigits(recipe.missingIngredients.length)} قلم)</span>
          </button>
        )}
      </div>
    </article>
  );
};
