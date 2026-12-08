import { useEffect } from 'react';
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
  Sparkles,
} from 'lucide-react';
import { Language, ScoredRecipe, ThemeMode } from '../types/recipe';
import {
  formatDigits,
  scaleIngredientAmount,
} from '../utils/recommendationEngine';
import {
  translateBudget,
  translateDifficulty,
  UI_TEXT,
} from '../i18n/translations';
import { RecipeImage } from './RecipeImage';
import { NutritionChart } from './NutritionChart';

interface RecipeModalProps {
  recipe: ScoredRecipe | null;
  servings: number;
  isFavorite: boolean;
  onClose: () => void;
  onToggleFavorite: (recipeId: number) => void;
  onOpenShoppingList: (recipe: ScoredRecipe) => void;
  lang: Language;
  theme: ThemeMode;
}

export function RecipeModal({
  recipe,
  servings,
  isFavorite,
  onClose,
  onToggleFavorite,
  onOpenShoppingList,
  lang,
  theme,
}: RecipeModalProps) {
  const t = UI_TEXT[lang];
  const isTraditional = theme === 'traditional';

  useEffect(() => {
    if (!recipe) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [recipe, onClose]);

  if (!recipe) return null;

  const steps = lang === 'fa' ? recipe.steps : recipe.stepsEn;
  const substitutes = lang === 'fa' ? recipe.substitutes : recipe.substitutesEn;
  const chefNote = lang === 'fa' ? recipe.chefNote : recipe.chefNoteEn;

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-900/55 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-stone-200 overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="recipe-modal-title"
      >
        {/* Modal Top Artwork Banner */}
        <div className="relative h-44 sm:h-52 shrink-0">
          <RecipeImage
            recipe={recipe}
            theme={theme}
            className="w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className={`absolute top-3 ${
              lang === 'fa' ? 'left-3' : 'right-3'
            } p-2 rounded-xl bg-black/45 hover:bg-black/65 text-white backdrop-blur-sm transition-colors`}
          >
            <X className="w-5 h-5" />
          </button>

          <div
            className={`absolute bottom-4 ${
              lang === 'fa' ? 'right-5 left-5' : 'left-5 right-5'
            } text-white`}
          >
            <span className="inline-block text-[11px] font-bold bg-white/20 backdrop-blur-sm px-2.5 py-0.5 rounded-lg mb-1.5">
              {lang === 'fa' ? recipe.category : recipe.categoryEn}
            </span>
            <h2
              id="recipe-modal-title"
              className="text-xl sm:text-2xl font-extrabold leading-tight"
            >
              {lang === 'fa' ? recipe.name : recipe.nameEn}
            </h2>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          {/* Quick Badges */}
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 bg-stone-100 text-stone-700 px-3 py-1.5 rounded-xl font-medium">
              <Clock className="w-4 h-4 text-emerald-600" />
              {t.modalPrep}: {formatDigits(recipe.prepMinutes, lang)}{' '}
              {t.minutes} • {t.modalCook}:{' '}
              {formatDigits(recipe.cookMinutes, lang)} {t.minutes}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-stone-100 text-stone-700 px-3 py-1.5 rounded-xl font-medium">
              <Wallet className="w-4 h-4 text-orange-500" />
              {translateBudget(recipe.budgetLevel, lang)}
            </span>
            <span className="inline-flex items-center gap-1.5 bg-stone-100 text-stone-700 px-3 py-1.5 rounded-xl font-medium">
              <ChefHat className="w-4 h-4 text-stone-600" />
              {t.modalDifficulty}: {translateDifficulty(recipe.difficulty, lang)}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold ${
                isTraditional
                  ? 'bg-[#e6f4f4] text-[#0d6e6e]'
                  : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              <Users className="w-4 h-4" />
              {t.modalServings} {formatDigits(servings, lang)} {t.personUnit}
            </span>
          </div>

          {/* Interactive Multi-Unit Nutrition Calculator & Chart */}
          <NutritionChart recipe={recipe} lang={lang} theme={theme} />

          {/* Ingredients */}
          <div>
            <h3 className="text-sm font-extrabold text-stone-900 mb-3">
              {t.modalIngredientsTitle} {formatDigits(servings, lang)}{' '}
              {t.personUnit})
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {recipe.ingredients.map((item, idx) => (
                <li
                  key={`${item.name}-${idx}`}
                  className="flex items-center justify-between bg-stone-50 border border-stone-200/80 rounded-xl px-3.5 py-2.5 text-sm"
                >
                  <span className="font-medium text-stone-800">
                    {lang === 'fa' ? item.name : (item.nameEn ?? item.name)}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2 py-0.5 rounded-lg ${
                      isTraditional
                        ? 'text-[#0d6e6e] bg-[#e6f4f4]'
                        : 'text-emerald-700 bg-emerald-50'
                    }`}
                  >
                    {scaleIngredientAmount(
                      lang === 'fa'
                        ? item.amount
                        : (item.amountEn ?? item.amount),
                      recipe.baseServings,
                      servings,
                      lang
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Detailed Step-by-Step Guide */}
          <div>
            <h3 className="text-sm font-extrabold text-stone-900 mb-3">
              {t.modalStepsTitle}
            </h3>
            <ol className="space-y-3">
              {steps.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 bg-stone-50/90 p-3.5 rounded-xl border border-stone-200/60"
                >
                  <span
                    className={`w-6 h-6 rounded-full text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                      isTraditional ? 'bg-[#0d6e6e]' : 'bg-emerald-600'
                    }`}
                  >
                    {formatDigits(index + 1, lang)}
                  </span>
                  <p className="text-sm text-stone-700 leading-relaxed">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Chef Secret Note */}
          {chefNote && (
            <div
              className={`rounded-2xl p-4 flex items-start gap-3 border ${
                isTraditional
                  ? 'bg-[#e6f4f4]/70 border-[#0d6e6e]/30'
                  : 'bg-teal-50 border-teal-200'
              }`}
            >
              <Sparkles className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-teal-900 mb-1">
                  {t.modalChefNote}
                </h4>
                <p className="text-xs sm:text-sm text-teal-900/90 leading-relaxed">
                  {chefNote}
                </p>
              </div>
            </div>
          )}

          {/* Economic Tip */}
          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 flex items-start gap-3">
            <Lightbulb className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-orange-900 mb-1">
                {t.modalEconomicTip}
              </h4>
              <p className="text-xs sm:text-sm text-orange-800 leading-relaxed">
                {lang === 'fa' ? recipe.economicTip : recipe.economicTipEn}
              </p>
            </div>
          </div>

          {/* Substitutes */}
          {substitutes.length > 0 && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-start gap-3">
              <Repeat className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-emerald-900 mb-1.5">
                  {t.modalSubstitutes}
                </h4>
                <ul className="space-y-1 text-xs sm:text-sm text-emerald-800 list-disc list-inside">
                  {substitutes.map((sub, i) => (
                    <li key={i}>{sub}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-5 py-3.5 border-t border-stone-200 bg-stone-50 flex flex-wrap items-center justify-between gap-2 shrink-0">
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
              <span>{isFavorite ? t.modalRemoveFav : t.modalAddFav}</span>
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
                <span>{t.modalShoppingList}</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-stone-200 hover:bg-stone-300 text-stone-800 transition-colors"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}
