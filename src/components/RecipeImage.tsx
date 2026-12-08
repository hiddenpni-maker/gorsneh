import { useEffect, useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';
import { Recipe, ThemeMode } from '../types/recipe';
import {
  getImmediateExactPhoto,
  resolveExactDishPhoto,
} from '../data/dishPhotos';

interface RecipeImageProps {
  recipe: Recipe;
  theme: ThemeMode;
  className?: string;
  compact?: boolean;
}

export function RecipeImage({
  recipe,
  theme,
  className = '',
  compact = false,
}: RecipeImageProps) {
  const [photoUrl, setPhotoUrl] = useState<string | null | undefined>(() =>
    getImmediateExactPhoto(recipe)
  );
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setImgFailed(false);
    const immediate = getImmediateExactPhoto(recipe);
    setPhotoUrl(immediate);

    if (immediate === undefined) {
      resolveExactDishPhoto(recipe).then((resolved) => {
        if (!cancelled) {
          setPhotoUrl(resolved);
        }
      });
    }

    return () => {
      cancelled = true;
    };
  }, [recipe]);

  const [primary, secondary] = recipe.visualPalette;
  const isTraditional = theme === 'traditional';

  // Loading shimmer while fetching exact Wikipedia photo
  if (photoUrl === undefined) {
    return (
      <div
        className={`relative overflow-hidden select-none animate-pulse ${
          isTraditional ? 'bg-[#124e56]/80' : 'bg-stone-200'
        } ${className}`}
      />
    );
  }

  // Exact verified real dish photograph
  if (photoUrl && !imgFailed) {
    return (
      <div
        className={`relative overflow-hidden select-none bg-stone-200 ${
          isTraditional ? 'ring-1 ring-inset ring-[#d9822b]/30' : ''
        } ${className}`}
      >
        <img
          src={photoUrl}
          alt={recipe.name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover block transition-transform duration-300 hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15" />
      </div>
    );
  }

  // Honest culinary fallback card (NEVER shows a wrong dish's photograph!)
  return (
    <div
      className={`relative overflow-hidden select-none flex flex-col items-center justify-center text-center px-4 ${className}`}
      style={{
        background: isTraditional
          ? `linear-gradient(135deg, #0d5c63 0%, ${primary} 100%)`
          : `linear-gradient(135deg, ${primary} 0%, ${secondary} 100%)`,
      }}
    >
      {/* Subtle decorative pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 25%, #ffffff 1.5px, transparent 1.5px), radial-gradient(circle at 80% 75%, #ffffff 1.5px, transparent 1.5px)',
          backgroundSize: '24px 24px',
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-black/25" />

      <div className="relative z-10 flex flex-col items-center gap-1.5">
        <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center text-white shadow-sm">
          <UtensilsCrossed className="w-5 h-5" />
        </div>
        {!compact && (
          <span className="text-xs font-bold text-white/95 drop-shadow-sm">
            {recipe.name}
          </span>
        )}
        <div className="flex flex-wrap items-center justify-center gap-1 max-w-[230px]">
          {recipe.mainIngredients.slice(0, 3).map((ing) => (
            <span
              key={ing}
              className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-black/30 text-white/95 backdrop-blur-sm border border-white/15"
            >
              {ing}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
