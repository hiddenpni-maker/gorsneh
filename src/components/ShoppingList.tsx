import React, { useState, useEffect } from 'react';
import { X, Copy, Check, ShoppingCart } from 'lucide-react';
import { ScoredRecipe } from '../types/recipe';
import { toPersianDigits } from '../utils/recommendationEngine';

interface ShoppingListProps {
  recipe: ScoredRecipe | null;
  onClose: () => void;
}

export const ShoppingList: React.FC<ShoppingListProps> = ({
  recipe,
  onClose,
}) => {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCheckedItems({});
    setCopied(false);
  }, [recipe?.id]);

  if (!recipe) return null;

  const missing = recipe.missingIngredients;

  const toggleItem = (item: string) => {
    setCheckedItems((prev) => ({ ...prev, [item]: !prev[item] }));
  };

  const handleCopy = async () => {
    const text = `لیست خرید برای «${recipe.name}»:\n${missing
      .map((item) => `- ${item}`)
      .join('\n')}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for restricted clipboard contexts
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
                لیست خرید
              </h2>
              <p className="text-xs text-stone-500">برای تهیه {recipe.name}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="p-1.5 rounded-xl text-stone-500 hover:bg-stone-200/70"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5">
          {missing.length === 0 ? (
            <p className="text-sm text-emerald-700 bg-emerald-50 p-4 rounded-xl text-center font-medium">
              هیچ ماده کمبودی وجود ندارد؛ همه اقلام را در خانه دارید!
            </p>
          ) : (
            <>
              <p className="text-xs text-stone-500 mb-3">
                {toPersianDigits(missing.length)} قلم ماده کمبود برای این غذا:
              </p>
              <ul className="space-y-2 mb-5 max-h-64 overflow-y-auto">
                {missing.map((item) => {
                  const isChecked = !!checkedItems[item];
                  return (
                    <li key={item}>
                      <button
                        type="button"
                        onClick={() => toggleItem(item)}
                        className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl border text-sm transition-colors text-right ${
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
                        <span className="font-medium">{item}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>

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
                    <span>لیست خرید کپی شد!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>کپی کردن لیست خرید</span>
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
