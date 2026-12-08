import { useState, useEffect } from 'react';
import { X, Copy, Check, ShoppingCart } from 'lucide-react';
import { Language, ScoredRecipe } from '../types/recipe';
import { formatDigits } from '../utils/recommendationEngine';
import { translateIngredient, UI_TEXT } from '../i18n/translations';

interface ShoppingListProps {
  recipe: ScoredRecipe | null;
  onClose: () => void;
  lang: Language;
}

export function ShoppingList({ recipe, onClose, lang }: ShoppingListProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);
  const t = UI_TEXT[lang];

  useEffect(() => {
    setCheckedItems({});
    setCopied(false);
  }, [recipe?.id]);

  if (!recipe) return null;

  const missingMain = recipe.missingIngredients;
  const missingOptional = recipe.missingOptionalIngredients ?? [];
  const dishName = lang === 'fa' ? recipe.name : recipe.nameEn;

  const toggleItem = (item: string) => {
    setCheckedItems((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  const handleCopy = async () => {
    const header =
      lang === 'fa'
        ? `لیست خرید برای «${dishName}»:`
        : `Shopping List for "${dishName}":`;
    const mainLines = missingMain.map(
      (item) => `- ${translateIngredient(item, lang)}`
    );
    const text = `${header}\n${mainLines.join('\n')}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-stone-900/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-md rounded-2xl shadow-xl border border-stone-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="px-5 py-4 border-b border-stone-200 flex items-center justify-between bg-orange-50/70">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-orange-600" />
            <div>
              <h2 className="text-base font-extrabold text-stone-900">
                {t.shoppingTitle}
              </h2>
              <p className="text-xs text-stone-500">
                {t.shoppingFor} {dishName}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="p-1.5 rounded-xl text-stone-500 hover:bg-stone-200/70"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          {missingMain.length === 0 ? (
            <p className="text-sm text-emerald-700 bg-emerald-50 p-4 rounded-xl text-center font-medium">
              {t.shoppingEmpty}
            </p>
          ) : (
            <>
              <p className="text-xs text-stone-500 mb-3">
                {formatDigits(missingMain.length, lang)}{' '}
                {t.shoppingMissingCount}
              </p>
              <ul className="space-y-2 mb-4 max-h-56 overflow-y-auto">
                {missingMain.map((item) => {
                  const isChecked = !!checkedItems[item];
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => toggleItem(item)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-sm transition-colors ${
                          lang === 'fa' ? 'text-right' : 'text-left'
                        } ${
                          isChecked
                            ? 'bg-stone-50 border-stone-200 text-stone-400 line-through'
                            : 'bg-white border-stone-200 text-stone-800 hover:border-orange-300'
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                            isChecked
                              ? 'bg-emerald-600 border-emerald-600 text-white'
                              : 'border-stone-300 bg-white'
                          }`}
                        >
                          {isChecked && <Check className="w-3.5 h-3.5" />}
                        </span>
                        <span className="font-medium">
                          {translateIngredient(item, lang)}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>

              {missingOptional.length > 0 && (
                <div className="mb-4 pt-3 border-t border-stone-100">
                  <p className="text-[11px] font-semibold text-stone-400 mb-1.5">
                    {t.shoppingOptionalHeading}
                  </p>
                  <p className="text-xs text-stone-500">
                    {missingOptional
                      .map((item) => translateIngredient(item, lang))
                      .join(lang === 'fa' ? '، ' : ', ')}
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={handleCopy}
                className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-bold transition-colors ${
                  copied
                    ? 'bg-emerald-600 text-white'
                    : 'bg-orange-500 hover:bg-orange-600 text-white'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>{t.copiedList}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{t.copyList}</span>
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
