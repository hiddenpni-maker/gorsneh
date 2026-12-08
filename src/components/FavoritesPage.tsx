import { Heart, ArrowRight, ArrowLeft } from 'lucide-react';
import { Language, ScoredRecipe, ThemeMode } from '../types/recipe';
import { RecipeCard } from './RecipeCard';
import { formatDigits } from '../utils/recommendationEngine';
import { UI_TEXT } from '../i18n/translations';

interface FavoritesPageProps {
  favoriteRecipes: ScoredRecipe[];
  onToggleFavorite: (recipeId: number) => void;
  onOpenModal: (recipe: ScoredRecipe) => void;
  onOpenShoppingList: (recipe: ScoredRecipe) => void;
  onBackHome: () => void;
  lang: Language;
  theme: ThemeMode;
}

export function FavoritesPage({
  favoriteRecipes,
  onToggleFavorite,
  onOpenModal,
  onOpenShoppingList,
  onBackHome,
  lang,
  theme,
}: FavoritesPageProps) {
  const t = UI_TEXT[lang];
  const isTraditional = theme === 'traditional';

  return (
    <div className="space-y-6">
      <div
        className={`bg-white rounded-2xl border p-5 sm:p-6 shadow-sm flex flex-wrap items-center justify-between gap-3 ${
          isTraditional ? 'border-[#d9822b]/35' : 'border-stone-200'
        }`}
      >
        <div>
          <h2 className="text-xl font-extrabold text-stone-900 flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <span>{t.favoritesTitle}</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            {favoriteRecipes.length > 0
              ? `${formatDigits(favoriteRecipes.length, lang)} ${t.dishesCount}`
              : t.favoritesSubtitleEmpty}
          </p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs sm:text-sm font-semibold transition-colors"
        >
          {lang === 'fa' ? (
            <ArrowRight className="w-4 h-4" />
          ) : (
            <ArrowLeft className="w-4 h-4" />
          )}
          <span>{t.backHome}</span>
        </button>
      </div>

      {favoriteRecipes.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-stone-300 p-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-400 flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-stone-800">
            {t.favoritesEmptyTitle}
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto">
            {t.favoritesEmptyText}
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className={`inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-colors ${
              isTraditional
                ? 'bg-[#0d6e6e] hover:bg-[#095252]'
                : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            {t.findFoodBtn}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {favoriteRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
              onOpenModal={onOpenModal}
              onOpenShoppingList={onOpenShoppingList}
              lang={lang}
              theme={theme}
            />
          ))}
        </div>
      )}
    </div>
  );
}
