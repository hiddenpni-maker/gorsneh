import React from 'react';
import { Heart, ArrowRight } from 'lucide-react';
import { ScoredRecipe } from '../types/recipe';
import { RecipeCard } from './RecipeCard';
import { toPersianDigits } from '../utils/recommendationEngine';

interface FavoritesPageProps {
  favoriteRecipes: ScoredRecipe[];
  onToggleFavorite: (recipeId: number) => void;
  onOpenModal: (recipe: ScoredRecipe) => void;
  onOpenShoppingList: (recipe: ScoredRecipe) => void;
  onBackHome: () => void;
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({
  favoriteRecipes,
  onToggleFavorite,
  onOpenModal,
  onOpenShoppingList,
  onBackHome,
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 shadow-sm flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-extrabold text-stone-900 flex items-center gap-2">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500" />
            <span>غذاهای ذخیره‌شده</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            {favoriteRecipes.length > 0
              ? `${toPersianDigits(favoriteRecipes.length)} غذای موردعلاقه در مرورگر شما ذخیره شده است.`
              : 'غذاهایی که علامت قلب بزنید، اینجا ذخیره می‌شوند تا همیشه دم دست باشند.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs sm:text-sm font-semibold transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>بازگشت به صفحه اصلی</span>
        </button>
      </div>

      {favoriteRecipes.length === 0 ? (
        <div className="bg-white rounded-2xl border border-dashed border-stone-300 p-10 text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-400 flex items-center justify-center mx-auto">
            <Heart className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-stone-800">
            هنوز غذایی ذخیره نکرده‌ای!
          </h3>
          <p className="text-xs sm:text-sm text-stone-500 max-w-md mx-auto">
            به صفحه اصلی برو، مواد داخل خونه رو انتخاب کن و روی قلب غذاهایی که دوست داری بزن.
          </p>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
          >
            پیدا کردن غذا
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
            />
          ))}
        </div>
      )}
    </div>
  );
};
