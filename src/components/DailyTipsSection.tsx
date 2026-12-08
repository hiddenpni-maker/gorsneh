import { useMemo, useState } from 'react';
import { Sparkles, Lightbulb, Shuffle, ArrowRight, ArrowLeft } from 'lucide-react';
import { COOKING_TIPS, getDailyFeaturedTip } from '../data/cookingTipsData';
import { CookingTip, Language, ThemeMode } from '../types/recipe';
import { UI_TEXT } from '../i18n/translations';
import { formatDigits } from '../utils/recommendationEngine';

interface DailyTipBannerProps {
  lang: Language;
  theme: ThemeMode;
  onOpenTipsPage: () => void;
}

export function DailyTipBanner({
  lang,
  theme,
  onOpenTipsPage,
}: DailyTipBannerProps) {
  const t = UI_TEXT[lang];
  const isTraditional = theme === 'traditional';
  const todayTip = useMemo(() => getDailyFeaturedTip(), []);

  return (
    <section
      className={`rounded-2xl border p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
        isTraditional
          ? 'bg-gradient-to-l from-[#fff7e8] to-[#fbf7ef] border-[#d9822b]/40'
          : 'bg-gradient-to-l from-orange-50 to-amber-50/50 border-orange-200'
      }`}
    >
      <div className="space-y-1.5 flex-1">
        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-orange-500 text-white">
          <Sparkles className="w-3 h-3" />
          <span>{t.dailyTipBadge}</span>
          <span>•</span>
          <span>{lang === 'fa' ? todayTip.categoryFa : todayTip.categoryEn}</span>
        </div>
        <h3 className="text-sm sm:text-base font-extrabold text-stone-900">
          {lang === 'fa' ? todayTip.titleFa : todayTip.titleEn}
        </h3>
        <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
          {lang === 'fa' ? todayTip.contentFa : todayTip.contentEn}
        </p>
      </div>

      <button
        type="button"
        onClick={onOpenTipsPage}
        className={`shrink-0 inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors ${
          isTraditional
            ? 'bg-[#0d6e6e] hover:bg-[#095252] text-white'
            : 'bg-orange-500 hover:bg-orange-600 text-white'
        }`}
      >
        <span>{t.viewAllTips}</span>
        {lang === 'fa' ? (
          <ArrowLeft className="w-3.5 h-3.5" />
        ) : (
          <ArrowRight className="w-3.5 h-3.5" />
        )}
      </button>
    </section>
  );
}

interface DailyTipsPageProps {
  lang: Language;
  theme: ThemeMode;
  onBackHome: () => void;
}

export function DailyTipsPage({
  lang,
  theme,
  onBackHome,
}: DailyTipsPageProps) {
  const t = UI_TEXT[lang];
  const isTraditional = theme === 'traditional';

  const todayTip = useMemo(() => getDailyFeaturedTip(), []);
  const [featured, setFeatured] = useState<CookingTip>(todayTip);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const tip of COOKING_TIPS) {
      map.set(tip.categoryFa, lang === 'fa' ? tip.categoryFa : tip.categoryEn);
    }
    return Array.from(map.entries());
  }, [lang]);

  const filteredTips = useMemo(() => {
    if (selectedCategory === 'ALL') return COOKING_TIPS;
    return COOKING_TIPS.filter((tip) => tip.categoryFa === selectedCategory);
  }, [selectedCategory]);

  const handleRandomTip = () => {
    const next = COOKING_TIPS[Math.floor(Math.random() * COOKING_TIPS.length)];
    setFeatured(next);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div
        className={`rounded-2xl border p-5 sm:p-6 shadow-sm flex flex-wrap items-center justify-between gap-3 ${
          isTraditional
            ? 'bg-white border-[#d9822b]/35'
            : 'bg-white border-stone-200'
        }`}
      >
        <div>
          <h2 className="text-xl font-extrabold text-stone-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-orange-500" />
            <span>{t.dailyTipsPageTitle}</span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-500 mt-1">
            {t.dailyTipsPageSubtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleRandomTip}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <Shuffle className="w-4 h-4" />
            <span>{t.randomTipBtn}</span>
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs sm:text-sm font-semibold transition-colors"
          >
            <span>{t.backHome}</span>
          </button>
        </div>
      </div>

      {/* Featured Tip of the Day Card */}
      <div
        className={`rounded-3xl p-6 sm:p-7 text-white shadow-md space-y-3 ${
          isTraditional
            ? 'persian-hero-pattern border border-[#d9822b]/40'
            : 'bg-gradient-to-l from-emerald-700 to-teal-600'
        }`}
      >
        <div className="inline-flex items-center gap-2 text-xs font-bold bg-white/15 px-3 py-1 rounded-full">
          <Lightbulb className="w-3.5 h-3.5 text-amber-300" />
          <span>{t.dailyTipBadge}</span>
          <span>•</span>
          <span>{lang === 'fa' ? featured.categoryFa : featured.categoryEn}</span>
        </div>
        <h3 className="text-xl sm:text-2xl font-extrabold">
          {lang === 'fa' ? featured.titleFa : featured.titleEn}
        </h3>
        <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-3xl">
          {lang === 'fa' ? featured.contentFa : featured.contentEn}
        </p>
        <div className="bg-black/20 border border-white/15 rounded-2xl p-3.5 text-xs sm:text-sm text-amber-100">
          <strong className="text-amber-300">{t.proHackLabel} </strong>
          {lang === 'fa' ? featured.proHackFa : featured.proHackEn}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('ALL')}
          className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
            selectedCategory === 'ALL'
              ? isTraditional
                ? 'bg-[#0d6e6e] text-white border-[#0d6e6e]'
                : 'bg-emerald-600 text-white border-emerald-600'
              : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
          }`}
        >
          {t.allCategories} ({formatDigits(COOKING_TIPS.length, lang)})
        </button>
        {categories.map(([catKey, catLabel]) => (
          <button
            key={catKey}
            type="button"
            onClick={() => setSelectedCategory(catKey)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-colors ${
              selectedCategory === catKey
                ? isTraditional
                  ? 'bg-[#0d6e6e] text-white border-[#0d6e6e]'
                  : 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white text-stone-700 border-stone-200 hover:bg-stone-100'
            }`}
          >
            {catLabel}
          </button>
        ))}
      </div>

      {/* Tips Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTips.map((tip) => (
          <article
            key={tip.id}
            className={`bg-white rounded-2xl border p-5 shadow-sm flex flex-col justify-between space-y-3 ${
              isTraditional ? 'border-[#d9822b]/30' : 'border-stone-200'
            }`}
          >
            <div className="space-y-2">
              <span
                className={`inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-md ${
                  isTraditional
                    ? 'bg-[#e6f4f4] text-[#0d6e6e]'
                    : 'bg-emerald-50 text-emerald-700'
                }`}
              >
                {lang === 'fa' ? tip.categoryFa : tip.categoryEn}
              </span>
              <h4 className="text-base font-extrabold text-stone-900">
                {lang === 'fa' ? tip.titleFa : tip.titleEn}
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                {lang === 'fa' ? tip.contentFa : tip.contentEn}
              </p>
            </div>
            <div className="bg-orange-50/80 border border-orange-200/80 rounded-xl p-3 text-xs text-orange-900">
              <strong className="text-orange-700">{t.proHackLabel} </strong>
              {lang === 'fa' ? tip.proHackFa : tip.proHackEn}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
