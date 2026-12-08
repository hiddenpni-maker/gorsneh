import React, { useEffect, useMemo, useState } from 'react';
import { Sparkles, SearchX, Utensils } from 'lucide-react';
import { Header } from './components/Header';
import { IngredientSelector } from './components/IngredientSelector';
import { FilterPanel } from './components/FilterPanel';
import { RecipeCard } from './components/RecipeCard';
import { RecipeModal } from './components/RecipeModal';
import { ShoppingList } from './components/ShoppingList';
import { FavoritesPage } from './components/FavoritesPage';
import { AboutPage } from './components/AboutPage';
import { recipesData } from './data/recipesData';
import {
  getRecommendedRecipes,
  pickRandomRecipe,
  scoreRecipe,
  toPersianDigits,
} from './utils/recommendationEngine';
import { FilterState, PageView, ScoredRecipe } from './types/recipe';

const FAVORITES_STORAGE_KEY = 'gorsneh_favorite_recipe_ids';

const DEFAULT_FILTERS: FilterState = {
  selectedTime: 'مهم نیست',
  selectedBudget: 'متوسط',
  servings: 2,
  vegetarianOnly: false,
  studentFriendlyOnly: false,
  kidFriendlyOnly: false,
  sortBy: 'best_match',
  searchQuery: '',
};

const QUICK_STAPLES = [
  'تخم‌مرغ',
  'سیب‌زمینی',
  'پیاز',
  'برنج',
  'رب',
  'روغن',
  'گوجه',
];

export function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [hasSearched, setHasSearched] = useState(false);

  const [favoriteIds, setFavoriteIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [activeModalRecipe, setActiveModalRecipe] =
    useState<ScoredRecipe | null>(null);
  const [shoppingListRecipe, setShoppingListRecipe] =
    useState<ScoredRecipe | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  const handleToggleIngredient = (ingredient: string) => {
    setSelectedIngredients((prev) =>
      prev.includes(ingredient)
        ? prev.filter((item) => item !== ingredient)
        : [...prev, ingredient]
    );
  };

  const handleChangeFilters = (next: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...next }));
  };

  const handleToggleFavorite = (recipeId: number) => {
    setFavoriteIds((prev) =>
      prev.includes(recipeId)
        ? prev.filter((id) => id !== recipeId)
        : [...prev, recipeId]
    );
  };

  const handleSuggest = () => {
    setHasSearched(true);
    const resultsEl = document.getElementById('results-section');
    if (resultsEl) {
      resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleRandomPick = () => {
    setHasSearched(true);
    const randomDish = pickRandomRecipe(
      recipesData,
      selectedIngredients,
      filters
    );
    if (randomDish) {
      setActiveModalRecipe(randomDish);
    }
  };

  const recommendedRecipes = useMemo(() => {
    if (!hasSearched && !filters.searchQuery.trim()) return [];
    return getRecommendedRecipes(
      recipesData,
      selectedIngredients,
      filters,
      7
    );
  }, [hasSearched, selectedIngredients, filters]);

  const favoriteRecipes = useMemo(() => {
    const favSet = new Set(favoriteIds);
    return recipesData
      .filter((r) => favSet.has(r.id))
      .map((r) => scoreRecipe(r, selectedIngredients, filters));
  }, [favoriteIds, selectedIngredients, filters]);

  const showEmptyPrompt =
    !hasSearched &&
    selectedIngredients.length === 0 &&
    !filters.searchQuery.trim();

  const showNoResults =
    (hasSearched || filters.searchQuery.trim().length > 0) &&
    recommendedRecipes.length === 0;

  return (
    <div className="min-h-screen flex flex-col bg-stone-50 text-stone-800">
      <Header
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        favoritesCount={favoriteIds.length}
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 sm:py-8">
        {currentPage === 'home' && (
          <div className="space-y-6">
            {/* Hero Intro */}
            <section className="bg-gradient-to-l from-emerald-700 to-emerald-600 rounded-3xl p-6 sm:p-8 text-white shadow-md">
              <div className="max-w-2xl space-y-2.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-3 py-1 rounded-full">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>پیشنهاد سریع با دیتابیس ۵۲ غذای ایرانی</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold">
                  امروز چی بپزم؟
                </h2>
                <p className="text-sm sm:text-base text-emerald-50 leading-relaxed">
                  نمی‌دونی چی بپزی؟ مواد خونه، بودجه و زمانت رو انتخاب کن تا چند
                  غذای مناسب بهت پیشنهاد بدیم.
                </p>
              </div>
            </section>

            {/* Ingredient Selector */}
            <IngredientSelector
              selectedIngredients={selectedIngredients}
              onToggleIngredient={handleToggleIngredient}
              onClearAll={() => setSelectedIngredients([])}
              onSelectQuickStaples={() =>
                setSelectedIngredients(QUICK_STAPLES)
              }
            />

            {/* Filters & CTA */}
            <FilterPanel
              filters={filters}
              onChangeFilters={handleChangeFilters}
              onSuggest={handleSuggest}
              onRandomPick={handleRandomPick}
            />

            {/* Results Section */}
            <section id="results-section" className="pt-2">
              {showEmptyPrompt && (
                <div className="bg-white rounded-2xl border border-dashed border-stone-300 p-8 sm:p-10 text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-2">
                    <Utensils className="w-6 h-6" />
                  </div>
                  <p className="text-sm sm:text-base font-bold text-stone-800">
                    برای شروع چند ماده غذایی که توی خونه داری رو انتخاب کن.
                  </p>
                  <p className="text-xs text-stone-500">
                    بعد زمان و بودجه رو مشخص کن و دکمه «غذا پیشنهاد بده» رو
                    بزن.
                  </p>
                </div>
              )}

              {showNoResults && (
                <div className="bg-white rounded-2xl border border-orange-200 p-8 text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center mx-auto mb-2">
                    <SearchX className="w-6 h-6" />
                  </div>
                  <p className="text-sm sm:text-base font-bold text-stone-800">
                    با این ترکیب چیزی پیدا نکردیم. چند ماده دیگه انتخاب کن یا
                    زمان و بودجه رو تغییر بده.
                  </p>
                  <p className="text-xs text-stone-500">
                    فعلاً غذایی با این شرایط پیدا نکردیم. چند ماده بیشتر انتخاب
                    کن یا زمان پخت رو تغییر بده.
                  </p>
                </div>
              )}

              {recommendedRecipes.length > 0 && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-stone-900">
                      پیشنهادهای گرسنه برای شما (
                      {toPersianDigits(recommendedRecipes.length)} غذا)
                    </h3>
                    <span className="text-xs text-stone-500">
                      مرتب‌شده بر اساس امتیاز تطابق، زمان و بودجه
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {recommendedRecipes.map((recipe) => (
                      <RecipeCard
                        key={recipe.id}
                        recipe={recipe}
                        isFavorite={favoriteIds.includes(recipe.id)}
                        onToggleFavorite={handleToggleFavorite}
                        onOpenModal={setActiveModalRecipe}
                        onOpenShoppingList={setShoppingListRecipe}
                      />
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>
        )}

        {currentPage === 'favorites' && (
          <FavoritesPage
            favoriteRecipes={favoriteRecipes}
            onToggleFavorite={handleToggleFavorite}
            onOpenModal={setActiveModalRecipe}
            onOpenShoppingList={setShoppingListRecipe}
            onBackHome={() => setCurrentPage('home')}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage onBackHome={() => setCurrentPage('home')} />
        )}
      </main>

      <footer className="border-t border-stone-200 bg-white py-4 text-center text-xs text-stone-500">
        گرسنه — با چیزایی که داری، غذا پیدا کن
      </footer>

      {/* Recipe Details Modal */}
      <RecipeModal
        recipe={activeModalRecipe}
        servings={filters.servings}
        isFavorite={
          activeModalRecipe ? favoriteIds.includes(activeModalRecipe.id) : false
        }
        onClose={() => setActiveModalRecipe(null)}
        onToggleFavorite={handleToggleFavorite}
        onOpenShoppingList={setShoppingListRecipe}
      />

      {/* Shopping List Modal */}
      <ShoppingList
        recipe={shoppingListRecipe}
        onClose={() => setShoppingListRecipe(null)}
      />
    </div>
  );
}

export default App;
