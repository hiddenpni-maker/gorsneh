import {
  Clock,
  Wallet,
  ChefHat,
  Heart,
  BookOpen,
  ShoppingCart,
  CheckCircle2,
  AlertCircle,
  Flame,
} from 'lucide-react';
import { Language, ScoredRecipe, ThemeMode } from '../types/recipe';
import { formatDigits } from '../utils/recommendationEngine';
import {
  translateBudget,
  translateDifficulty,
  translateIngredient,
  UI_TEXT,
} from '../i18n/translations';
import { RecipeImage } from './RecipeImage';

interface RecipeCardProps {
  recipe: ScoredRecipe;
  isFavorite: boolean;
  onToggleFavorite: (recipeId: number) => void;
  onOpenModal: (recipe: ScoredRecipe) => void;
  onOpenShoppingList: (recipe: ScoredRecipe) => void;
  lang: Language;
  theme: ThemeMode;
}

export function RecipeCard({
  recipe,
  isFavorite,
  onToggleFavorite,
  onOpenModal,
  onOpenShoppingList,
  lang,
  theme,
}: RecipeCardProps) {
  const t = UI_TEXT[lang];
  const isTraditional = theme === 'traditional';
  const sep = lang === 'fa' ? '، ' : ', ';

  const servingCalories = Math.round(
    (recipe.nutritionPer100g.calories * recipe.servingWeightGrams) / 100
  );

  const matchBadgeColor = recipe.isReadyToCook
    ? 'bg-emerald-600 text-white'
    : recipe.matchPercentage >= 65 && !recipe.missingCoreProtein
      ? 'bg-orange-500 text-white'
      : 'bg-stone-800/85 text-white';

  return (
    <article
      className={`bg-white rounded-2xl border overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between ${
        recipe.isReadyToCook
          ? 'border-emerald-400/80 ring-1 ring-emerald-500/20'
          : isTraditional
            ? 'border-[#d9822b]/35'
            : 'border-stone-200'
      }`}
    >
      <div>
        {/* Dish Photograph Header */}
        <div
          className="relative h-44 cursor-pointer"
          onClick={() => onOpenModal(recipe)}
        >
          <RecipeImage
            recipe={recipe}
            theme={theme}
            className="w-full h-full"
            compact
          />
          <span
            className={`absolute top-3 ${
              lang === 'fa' ? 'right-3' : 'left-3'
            } text-[11px] font-bold px-2.5 py-1 rounded-lg bg-white/95 text-stone-800 shadow-sm`}
          >
            {lang === 'fa' ? recipe.category : recipe.categoryEn}
          </span>
          <span
            className={`absolute top-3 ${
              lang === 'fa' ? 'left-3' : 'right-3'
            } text-xs font-bold px-2.5 py-1 rounded-lg shadow-sm ${matchBadgeColor}`}
          >
            {recipe.isReadyToCook
              ? `✓ ${t.readyToCookBadge}`
              : `${formatDigits(recipe.matchPercentage, lang)}% ${t.matchLabel}`}
          </span>
          <span
            className={`absolute bottom-2.5 ${
              lang === 'fa' ? 'right-3' : 'left-3'
            } inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-md bg-black/60 text-white backdrop-blur-sm`}
          >
            <Flame className="w-3 h-3 text-amber-300" />
            {formatDigits(servingCalories, lang)} {t.kcalPerServing}
          </span>
        </div>

        <div className="p-4 sm:p-5">
          {/* Title */}
          <h3 className="text-base sm:text-lg font-extrabold text-stone-900 leading-snug mb-3">
            {lang === 'fa' ? recipe.name : recipe.nameEn}
          </h3>

          {/* Meta Badges */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-stone-600 mb-3">
            <span className="inline-flex items-center gap-1 bg-stone-100 px-2 py-1 rounded-lg">
              <Clock
                className={`w-3.5 h-3.5 ${isTraditional ? 'text-[#0d6e6e]' : 'text-emerald-600'}`}
              />
              {formatDigits(recipe.timeMinutes, lang)} {t.minutes}
            </span>
            <span className="inline-flex items-center gap-1 bg-stone-100 px-2 py-1 rounded-lg">
              <Wallet className="w-3.5 h-3.5 text-orange-500" />
              {translateBudget(recipe.budgetLevel, lang)}
            </span>
            <span className="inline-flex items-center gap-1 bg-stone-100 px-2 py-1 rounded-lg">
              <ChefHat className="w-3.5 h-3.5 text-stone-500" />
              {translateDifficulty(recipe.difficulty, lang)}
            </span>
          </div>

          {/* Match Progress Bar */}
          <div className="w-full h-1.5 bg-stone-100 rounded-full overflow-hidden mb-3.5">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                recipe.isReadyToCook
                  ? 'bg-emerald-500'
                  : isTraditional
                    ? 'bg-[#0d6e6e]'
                    : 'bg-emerald-500'
              }`}
              style={{ width: `${recipe.matchPercentage}%` }}
            />
          </div>

          {/* Ingredients breakdown: clearly separated Main vs Optional */}
          <div className="space-y-2 text-xs">
            <div>
              <span className="font-semibold text-stone-700">
                {t.mainIngredientsLabel}{' '}
              </span>
              <span className="text-stone-600 leading-relaxed">
                {recipe.mainIngredients
                  .map((ing) => translateIngredient(ing, lang))
                  .join(sep)}
              </span>
            </div>

            {recipe.optionalIngredients.length > 0 && (
              <div className="text-[11px] text-stone-400 leading-relaxed">
                <span className="font-medium text-stone-500">
                  {t.optionalIngredientsLabel}{' '}
                </span>
                <span>
                  {recipe.optionalIngredients
                    .map((ing) => translateIngredient(ing, lang))
                    .join(sep)}
                </span>
              </div>
            )}

            {recipe.availableIngredients.length > 0 && (
              <div className="flex items-start gap-1.5 text-emerald-700 bg-emerald-50/70 p-2 rounded-xl">
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">{t.availableLabel} </span>
                  <span>
                    {recipe.availableIngredients
                      .map((ing) => translateIngredient(ing, lang))
                      .join(sep)}
                  </span>
                </div>
              </div>
            )}

            {recipe.missingIngredients.length > 0 ? (
              <div className="flex items-start gap-1.5 text-orange-800 bg-orange-50/80 p-2 rounded-xl">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-orange-600" />
                <div>
                  <span className="font-semibold">{t.missingLabel} </span>
                  <span>
                    {recipe.missingIngredients
                      .map((ing) => translateIngredient(ing, lang))
                      .join(sep)}
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 text-emerald-800 bg-emerald-50 p-2 rounded-xl font-medium">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t.allAvailableMsg}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 sm:px-5 pb-4 pt-3 border-t border-stone-100 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenModal(recipe)}
            className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-white text-xs sm:text-sm font-semibold transition-colors ${
              isTraditional
                ? 'bg-[#0d6e6e] hover:bg-[#095252]'
                : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>{t.viewRecipe}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(recipe.id)}
            aria-label={isFavorite ? t.saved : t.save}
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
              {isFavorite ? t.saved : t.save}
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
            <span>
              {t.shoppingListBtn} (
              {formatDigits(recipe.missingIngredients.length, lang)}{' '}
              {t.itemsWord})
            </span>
          </button>
        )}
      </div>
    </article>
  );
}
