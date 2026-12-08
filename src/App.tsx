import { useEffect, useMemo, useState } from 'react';
import { Sparkles, SearchX, Utensils } from 'lucide-react';
import { Header } from './components/Header';
import { IngredientSelector } from './components/IngredientSelector';
import { FilterPanel } from './components/FilterPanel';
import { RecipeCard } from './components/RecipeCard';
import { RecipeModal } from './components/RecipeModal';
import { ShoppingList } from './components/ShoppingList';
import { FavoritesPage } from './components/FavoritesPage';
import { AboutPage } from './components/AboutPage';
import { DailyTipBanner, DailyTipsPage } from './components/DailyTipsSection';
import { recipesData } from './data/recipesData';
import {
  formatDigits,
  getRecommendedRecipes,
  pickRandomRecipe,
  scoreRecipe,
} from './utils/recommendationEngine';
import {
  FilterState,
  Language,
  PageView,
  ScoredRecipe,
  ThemeMode,
} from './types/recipe';
import { UI_TEXT } from './i18n/translations';

const FAVORITES_STORAGE_KEY = 'gorsneh_favorite_recipe_ids';
const LANG_STORAGE_KEY = 'gorsneh_lang';
const THEME_STORAGE_KEY = 'gorsneh_theme';

const DEFAULT_FILTERS: FilterState = {
  selectedTime: 'مهم نیست',
  selectedBudget: 'متوسط',
  servings: 2,
  vegetarianOnly: false,
  studentFriendlyOnly: false,
  kidFriendlyOnly: false,
  onlyCookableNow: false,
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
  const [browseAllMode, setBrowseAllMode] = useState(false);

  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'en' ? 'en' : 'fa';
    } catch {
      return 'fa';
    }
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      return saved === 'modern' ? 'modern' : 'traditional';
    } catch {
      return 'traditional';
    }
  });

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
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.title =
      lang === 'fa'
        ? 'گرسنه | با چیزایی که داری، غذا پیدا کن'
        : 'Gorsneh | Cook Persian & Everyday Meals With What You Have';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage errors
    }
  }, [favoriteIds]);

  const t = UI_TEXT[lang];
  const isTraditional = theme === 'traditional';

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

  const scrollToResults = () => {
    setTimeout(() => {
      const resultsEl = document.getElementById('results-section');
      if (resultsEl) {
        resultsEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 50);
  };

  const handleSuggest = () => {
    setBrowseAllMode(false);
    setHasSearched(true);
    scrollToResults();
  };

  const handleBrowseAll = () => {
    setBrowseAllMode(true);
    setHasSearched(true);
    scrollToResults();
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
      12,
      browseAllMode
    );
  }, [hasSearched, selectedIngredients, filters, browseAllMode]);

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
    <div
      className={`min-h-screen flex flex-col text-stone-800 ${
        isTraditional ? 'persian-tile-bg' : 'bg-stone-50'
      }`}
    >
      <Header
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        favoritesCount={favoriteIds.length}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === 'fa' ? 'en' : 'fa'))}
        theme={theme}
        onToggleTheme={() =>
          setTheme((tm) => (tm === 'traditional' ? 'modern' : 'traditional'))
        }
      />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6 sm:py-8">
        {currentPage === 'home' && (
          <div className="space-y-6">
            {/* Hero Intro */}
            <section
              className={`rounded-3xl p-6 sm:p-8 text-white shadow-md ${
                isTraditional
                  ? 'persian-hero-pattern border border-[#d9822b]/45'
                  : 'bg-gradient-to-l from-emerald-700 to-emerald-600'
              }`}
            >
              <div className="max-w-2xl space-y-2.5">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 px-3 py-1 rounded-full">
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>
                    {t.heroBadge} ({formatDigits(recipesData.length, lang)}{' '}
                    {t.dishesCount})
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold">
                  {t.heroTitle}
                </h2>
                <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                  {t.heroSubtitle}
                </p>
              </div>
            </section>

            {/* Daily Tip Highlight Banner */}
            <DailyTipBanner
              lang={lang}
              theme={theme}
              onOpenTipsPage={() => setCurrentPage('tips')}
            />

            {/* Ingredient Selector */}
            <IngredientSelector
              selectedIngredients={selectedIngredients}
              onToggleIngredient={handleToggleIngredient}
              onClearAll={() => setSelectedIngredients([])}
              onSelectQuickStaples={() => setSelectedIngredients(QUICK_STAPLES)}
              lang={lang}
              theme={theme}
            />

            {/* Filters & CTA */}
            <FilterPanel
              filters={filters}
              onChangeFilters={handleChangeFilters}
              onSuggest={handleSuggest}
              onRandomPick={handleRandomPick}
              onBrowseAll={handleBrowseAll}
              lang={lang}
              theme={theme}
            />

            {/* Results Section */}
            <section id="results-section" className="pt-2">
              {showEmptyPrompt && (
                <div className="bg-white rounded-2xl border border-dashed border-stone-300 p-8 sm:p-10 text-center space-y-2">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-2 ${
                      isTraditional
                        ? 'bg-[#e6f4f4] text-[#0d6e6e]'
                        : 'bg-emerald-50 text-emerald-600'
                    }`}
                  >
                    <Utensils className="w-6 h-6" />
                  </div>
                  <p className="text-sm sm:text-base font-bold text-stone-800">
                    {t.emptyPromptTitle}
                  </p>
                  <p className="text-xs text-stone-500">
                    {t.emptyPromptSubtitle}
                  </p>
                </div>
              )}

              {showNoResults && (
                <div className="bg-white rounded-2xl border border-orange-200 p-8 text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-500 flex items-center justify-center mx-auto mb-2">
                    <SearchX className="w-6 h-6" />
                  </div>
                  <p className="text-sm sm:text-base font-bold text-stone-800">
                    {t.noResultsTitle}
                  </p>
                  <p className="text-xs text-stone-500">
                    {t.noResultsSubtitle}
                  </p>
                </div>
              )}

              {recommendedRecipes.length > 0 && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-extrabold text-stone-900">
                      {t.resultsHeading} (
                      {formatDigits(recommendedRecipes.length, lang)}{' '}
                      {t.dishesCount})
                    </h3>
                    <span className="text-xs text-stone-500">
                      {t.resultsSubtext}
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
                        lang={lang}
                        theme={theme}
                      />
                    ))}
                  </div>
                </div>
              )}
            </section>
          </div>
        )}

        {currentPage === 'tips' && (
          <DailyTipsPage
            lang={lang}
            theme={theme}
            onBackHome={() => setCurrentPage('home')}
          />
        )}

        {currentPage === 'favorites' && (
          <FavoritesPage
            favoriteRecipes={favoriteRecipes}
            onToggleFavorite={handleToggleFavorite}
            onOpenModal={setActiveModalRecipe}
            onOpenShoppingList={setShoppingListRecipe}
            onBackHome={() => setCurrentPage('home')}
            lang={lang}
            theme={theme}
          />
        )}

        {currentPage === 'about' && (
          <AboutPage
            onBackHome={() => setCurrentPage('home')}
            lang={lang}
            theme={theme}
          />
        )}
      </main>

      <footer
        className={`border-t py-4 text-center text-xs text-stone-500 ${
          isTraditional
            ? 'bg-[#fbf7ef] border-[#d9822b]/30'
            : 'bg-white border-stone-200'
        }`}
      >
        {t.footerText}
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
        lang={lang}
        theme={theme}
      />

      {/* Shopping List Modal */}
      <ShoppingList
        recipe={shoppingListRecipe}
        onClose={() => setShoppingListRecipe(null)}
        lang={lang}
      />
    </div>
  );
}

export default App;
