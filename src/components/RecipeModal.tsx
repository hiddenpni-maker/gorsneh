import React, { useEffect } from 'react';
import {
  X,
  Clock,
  Wallet,
  Users,
  Heart,
  Lightbulb,
  Repeat,
  ShoppingCart,
  ChefHat,
} from 'lucide-react';
import { ScoredRecipe } from '../types/recipe';
import {
  scaleIngredientAmount,
  toPersianDigits,
} from '../utils/recommendationEngine';

interface RecipeModalProps {
  recipe: ScoredRecipe | null;
  servings: number;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (recipeId: number) => void;
  onOpenShoppingList: (recipe: ScoredRecipe) => void;
}

export const RecipeModal: React.FC<RecipeModalProps> = ({
  recipe,
  servings,
  isFavorite,
  onClose,
  onToggleFavorite,
  onOpenShoppingList,
}) => {
  useEffect(() => {
    if (!recipe) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [recipe, onClose]);

  if (!recipe) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-2xl shadow-xl border border-stone-200 overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="recipe-modal-title"
      >
        {/* Modal Header */}
        <div className="px-5 py-4 border-b border-stone-200 flex items-start justify-between gap-3 bg-emerald-50/50">
          <div>
            <span className="inline-block text-xs font-semibold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-lg mb-1">
              {recipe.category}
            </span>
            <h2
              id="recipe-modal-title"
              className="text-xl font-extrabold text-stone-900"
            >
              {recipe.name}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="p-2 rounded-xl text-stone-500 hover:bg-stone-200/70 hover:text-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-6">
          {/* Quick Badges */}
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 bg-stone-100 text-stone-700 px-3 py-1.5 rounded-xl font-medium">
              <Clock className="w-4 h-4 text-emerald-600" />
              {toPersianDigits(recipe.timeMinutes)} دقیقه
            </span>
            <span className="inline-flex items-center gap-1.5 bg-stone-100 text-stone-700 px-3 py-1.5 rounded-xl font-medium">
              <Wallet className="w-4 h-4 text-orange-500" />
              {recipe.budgetLevel}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-stone-100 text-stone-700 px-3 py-1.5 rounded-xl font-medium">
              <ChefHat className="w-4 h-4 text-stone-600" />
              سختی: {recipe.difficulty}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3 py-1.5 rounded-xl font-bold">
              <Users className="w-4 h-4" />
              مناسب برای {toPersianDigits(servings)} نفر
            </span>
          </div>

          {/* Ingredients */}
          <div>
            <h3 className="text-sm font-bold text-stone-900 mb-3">
              مواد لازم (تنظیم‌شده برای {toPersianDigits(servings)} نفر)
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {recipe.ingredients.map((item, idx) => (
                <li
                  key={`${item.name}-${idx}`}
                  className="flex items-center justify-between bg-stone-50 border border-stone-200/80 rounded-xl px-3.5 py-2.5 text-sm"
                >
                  <span className="font-medium text-stone-800">{item.name}</span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg">
                    {scaleIngredientAmount(
                      item.amount,
                      recipe.baseServings,
                      servings
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Steps */}
          <div>
            <h3 className="text-sm font-bold text-stone-900 mb-3">
              مراحل پخت مرحله‌به‌مرحله
            </h3>
            <ol className="space-y-3">
              {recipe.steps.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 bg-stone-50/80 p-3.5 rounded-xl border border-stone-100"
                >
                  <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {toPersianDigits(index + 1)}
                  </span>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Economic Tip */}
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-orange-900 mb-1">
                نکته اقتصادی
              </h4>
              <p className="text-xs sm:text-sm text-orange-800 leading-relaxed">
                {recipe.economicTip}
              </p>
            </div>
          </div>

          {/* Substitutes */}
          {recipe.substitutes.length > 0 && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3">
              <Repeat className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-emerald-900 mb-1.5">
                  جایگزین‌های ممکن
                </h4>
                <ul className="space-y-1 text-xs sm:text-sm text-emerald-800 list-disc list-inside">
                  {recipe.substitutes.map((sub, i) => (
                    <li key={i}>{sub}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3.5 border-t border-stone-200 bg-stone-50 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleFavorite(recipe.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors ${
                isFavorite
                  ? 'bg-rose-50 text-rose-600 border-rose-200'
                  : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
              }`}
            >
              <Heart
                className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`}
              />
              <span>
                {isFavorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
              </span>
            </button>

            {recipe.missingIngredients.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenShoppingList(recipe);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-orange-500 hover:bg-orange-600 text-white transition-colors"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>لیست خرید</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-stone-200 hover:bg-stone-300 text-stone-800 transition-colors"
          >
            بستن
          </button>
        </div>
      </div>
    </div>
  );
};
