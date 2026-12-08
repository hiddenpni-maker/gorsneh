import {
  UtensilsCrossed,
  Cpu,
  ShieldCheck,
  Palette,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import { Language, ThemeMode } from '../types/recipe';
import { UI_TEXT } from '../i18n/translations';

interface AboutPageProps {
  onBackHome: () => void;
  lang: Language;
  theme: ThemeMode;
}

export function AboutPage({ onBackHome, lang, theme }: AboutPageProps) {
  const t = UI_TEXT[lang];
  const isTraditional = theme === 'traditional';

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div
        className={`bg-white rounded-2xl border p-6 sm:p-8 shadow-sm space-y-5 ${
          isTraditional ? 'border-[#d9822b]/35' : 'border-stone-200'
        }`}
      >
        <div className="flex items-center gap-3">
          <div
            className={`w-12 h-12 rounded-2xl text-white flex items-center justify-center shadow-sm ${
              isTraditional ? 'bg-[#0d6e6e]' : 'bg-emerald-600'
            }`}
          >
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-stone-900">
              {t.aboutTitle}
            </h2>
            <p className="text-xs text-stone-500">{t.tagline}</p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
          {t.aboutIntro}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
              <Cpu className="w-4 h-4 shrink-0" />
              <span>{t.aboutFeature1Title}</span>
            </div>
            <p className="text-xs text-emerald-900/80 leading-relaxed">
              {t.aboutFeature1Text}
            </p>
          </div>

          <div className="bg-teal-50/70 border border-teal-200 rounded-2xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-teal-800 font-bold text-sm">
              <Palette className="w-4 h-4 shrink-0" />
              <span>{t.aboutFeature2Title}</span>
            </div>
            <p className="text-xs text-teal-900/80 leading-relaxed">
              {t.aboutFeature2Text}
            </p>
          </div>

          <div className="bg-orange-50/70 border border-orange-200 rounded-2xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-orange-800 font-bold text-sm">
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>{t.aboutFeature3Title}</span>
            </div>
            <p className="text-xs text-orange-900/80 leading-relaxed">
              {t.aboutFeature3Text}
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onBackHome}
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-colors ${
              isTraditional
                ? 'bg-[#0d6e6e] hover:bg-[#095252]'
                : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            {lang === 'fa' ? (
              <ArrowRight className="w-4 h-4" />
            ) : (
              <ArrowLeft className="w-4 h-4" />
            )}
            <span>{t.backHome}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
