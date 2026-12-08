import { useEffect, useState } from 'react';
import { Recipe, ThemeMode } from '../types/recipe';
import { getDishPhotoUrl } from '../data/dishPhotos';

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
  const [imgFailed, setImgFailed] = useState(false);
  const photoUrl = getDishPhotoUrl(recipe);

  useEffect(() => {
    setImgFailed(false);
  }, [recipe.id, photoUrl]);

  const [primary, secondary, garnish] = recipe.visualPalette;
  const isTraditional = theme === 'traditional';
  const uid = `dish-${recipe.id}-${compact ? 'sm' : 'lg'}`;

  if (!imgFailed) {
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

  return (
    <div
      className={`relative overflow-hidden select-none ${
        isTraditional
          ? 'bg-gradient-to-br from-[#0d5c63] via-[#134e5e] to-[#1b3a5c]'
          : 'bg-gradient-to-br from-stone-100 via-stone-50 to-emerald-50/70'
      } ${className}`}
    >
      <svg
        viewBox="0 0 320 180"
        className="w-full h-full object-cover block"
        role="img"
        aria-label={recipe.name}
      >
        <defs>
          <radialGradient id={`${uid}-bg`} cx="50%" cy="45%" r="65%">
            <stop
              offset="0%"
              stopColor={isTraditional ? '#1a6b72' : '#ffffff'}
              stopOpacity="0.9"
            />
            <stop
              offset="100%"
              stopColor={isTraditional ? '#0d3b4c' : '#e7e5e4'}
              stopOpacity="0.95"
            />
          </radialGradient>
          <radialGradient id={`${uid}-food`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor={secondary} />
            <stop offset="100%" stopColor={primary} />
          </radialGradient>
        </defs>

        <rect width="320" height="180" fill={`url(#${uid}-bg)`} />

        {isTraditional && (
          <g opacity="0.22" stroke="#f6d399" fill="none" strokeWidth="1.2">
            <path d="M0 0 L48 0 L0 48 Z" />
            <path d="M320 0 L272 0 L320 48 Z" />
            <path d="M0 180 L48 180 L0 132 Z" />
            <path d="M320 180 L272 180 L320 132 Z" />
            <circle cx="160" cy="92" r="76" strokeDasharray="4 4" />
          </g>
        )}

        <circle
          cx="160"
          cy="92"
          r="64"
          fill={isTraditional ? '#fdf8ee' : '#ffffff'}
          stroke={isTraditional ? '#d9822b' : '#e7e5e4'}
          strokeWidth={isTraditional ? '3' : '2'}
        />
        <circle cx="160" cy="92" r="46" fill={`url(#${uid}-food)`} />
        <circle cx="148" cy="86" r="6" fill={garnish} opacity="0.9" />
        <circle cx="170" cy="98" r="5" fill={garnish} opacity="0.9" />
      </svg>
    </div>
  );
}
