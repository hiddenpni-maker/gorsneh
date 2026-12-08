import { Recipe, ThemeMode } from '../types/recipe';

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
  const [primary, secondary, garnish] = recipe.visualPalette;
  const isTraditional = theme === 'traditional';
  const uid = `dish-${recipe.id}-${compact ? 'sm' : 'lg'}`;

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
          <filter id={`${uid}-shadow`} x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodOpacity="0.22" />
          </filter>
        </defs>

        {/* Backdrop */}
        <rect width="320" height="180" fill={`url(#${uid}-bg)`} />

        {/* Persian Geometric Corner Motifs in Traditional Theme */}
        {isTraditional && (
          <g opacity="0.22" stroke="#f6d399" fill="none" strokeWidth="1.2">
            <path d="M0 0 L48 0 L0 48 Z" />
            <path d="M320 0 L272 0 L320 48 Z" />
            <path d="M0 180 L48 180 L0 132 Z" />
            <path d="M320 180 L272 180 L320 132 Z" />
            <circle cx="160" cy="92" r="76" strokeDasharray="4 4" />
            <polygon points="160,12 172,24 160,36 148,24" fill="#d9822b" opacity="0.5" />
            <polygon points="160,148 172,160 160,172 148,160" fill="#d9822b" opacity="0.5" />
          </g>
        )}

        {/* Ceramic / Modern Plate */}
        <g filter={`url(#${uid}-shadow)`}>
          <circle
            cx="160"
            cy="92"
            r="64"
            fill={isTraditional ? '#fdf8ee' : '#ffffff'}
            stroke={isTraditional ? '#d9822b' : '#e7e5e4'}
            strokeWidth={isTraditional ? '3' : '2'}
          />
          {isTraditional && (
            <circle
              cx="160"
              cy="92"
              r="57"
              fill="none"
              stroke="#0d6e6e"
              strokeWidth="1.5"
              strokeDasharray="3 3"
              opacity="0.7"
            />
          )}
        </g>

        {/* Dish-specific Culinary Artwork */}
        {recipe.dishStyle === 'rice' && (
          <g>
            <circle cx="160" cy="92" r="46" fill="#fefce8" />
            <ellipse cx="160" cy="92" rx="40" ry="36" fill={`url(#${uid}-food)`} opacity="0.88" />
            {/* Saffron & garnish crown */}
            <path
              d="M132 84 Q160 56 188 84 Q160 76 132 84 Z"
              fill="#f59e0b"
              opacity="0.95"
            />
            <circle cx="146" cy="94" r="5" fill={garnish} />
            <circle cx="164" cy="100" r="6" fill={garnish} />
            <circle cx="176" cy="88" r="4.5" fill={garnish} />
            <circle cx="154" cy="82" r="4" fill="#dc2626" opacity="0.85" />
          </g>
        )}

        {recipe.dishStyle === 'stew' && (
          <g>
            <circle cx="160" cy="92" r="46" fill={`url(#${uid}-food)`} />
            <circle cx="144" cy="86" r="9" fill={primary} opacity="0.75" />
            <circle cx="172" cy="96" r="10" fill={primary} opacity="0.75" />
            <circle cx="158" cy="106" r="8" fill={secondary} opacity="0.9" />
            <ellipse cx="160" cy="80" rx="18" ry="6" fill={garnish} opacity="0.85" />
            <circle cx="148" cy="98" r="3" fill="#fef3c7" opacity="0.7" />
            <circle cx="176" cy="84" r="2.5" fill="#fef3c7" opacity="0.7" />
          </g>
        )}

        {recipe.dishStyle === 'soup' && (
          <g>
            <circle cx="160" cy="92" r="46" fill={`url(#${uid}-food)`} />
            <path
              d="M132 92 Q146 76 160 92 T188 92"
              fill="none"
              stroke={garnish}
              strokeWidth="4"
              strokeLinecap="round"
              opacity="0.9"
            />
            <circle cx="148" cy="84" r="4" fill="#ffffff" opacity="0.8" />
            <circle cx="172" cy="100" r="4.5" fill="#ffffff" opacity="0.8" />
            <circle cx="160" cy="92" r="6" fill={primary} opacity="0.5" />
          </g>
        )}

        {recipe.dishStyle === 'skillet' && (
          <g>
            <circle cx="160" cy="92" r="46" fill="#292524" />
            <circle cx="160" cy="92" r="41" fill={`url(#${uid}-food)`} />
            <circle cx="146" cy="88" r="11" fill="#fefce8" />
            <circle cx="146" cy="88" r="5.5" fill="#f59e0b" />
            <circle cx="174" cy="96" r="10" fill="#fefce8" />
            <circle cx="174" cy="96" r="5" fill="#f59e0b" />
            <circle cx="162" cy="76" r="4" fill={garnish} />
          </g>
        )}

        {recipe.dishStyle === 'kuku' && (
          <g>
            <circle cx="160" cy="92" r="44" fill={`url(#${uid}-food)`} />
            <line x1="160" y1="48" x2="160" y2="136" stroke="#ffffff" strokeWidth="2" opacity="0.6" />
            <line x1="116" y1="92" x2="204" y2="92" stroke="#ffffff" strokeWidth="2" opacity="0.6" />
            <circle cx="144" cy="78" r="4.5" fill={garnish} />
            <circle cx="176" cy="78" r="4.5" fill={garnish} />
            <circle cx="144" cy="106" r="4.5" fill={garnish} />
            <circle cx="176" cy="106" r="4.5" fill={garnish} />
          </g>
        )}

        {recipe.dishStyle === 'kebab' && (
          <g>
            <rect x="126" y="68" width="68" height="13" rx="6" fill={primary} />
            <rect x="126" y="86" width="68" height="13" rx="6" fill={primary} />
            <rect x="126" y="104" width="68" height="13" rx="6" fill={primary} />
            <circle cx="192" cy="74" r="7" fill="#dc2626" />
            <circle cx="192" cy="110" r="7" fill="#dc2626" />
            <circle cx="132" cy="92" r="4" fill={garnish} />
          </g>
        )}

        {recipe.dishStyle === 'pasta' && (
          <g>
            <circle cx="160" cy="92" r="44" fill="#fde68a" />
            <path
              d="M130 85 Q160 65 190 85 M126 96 Q160 76 194 96 M132 107 Q160 88 188 107"
              fill="none"
              stroke={primary}
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="160" cy="88" r="8" fill={secondary} opacity="0.9" />
            <circle cx="148" cy="100" r="4" fill={garnish} />
            <circle cx="172" cy="98" r="4" fill={garnish} />
          </g>
        )}

        {(recipe.dishStyle === 'salad' ||
          recipe.dishStyle === 'sandwich' ||
          recipe.dishStyle === 'dip') && (
          <g>
            <circle cx="160" cy="92" r="44" fill={`url(#${uid}-food)`} />
            <circle cx="146" cy="84" r="9" fill={secondary} opacity="0.9" />
            <circle cx="174" cy="86" r="8" fill={garnish} opacity="0.9" />
            <circle cx="160" cy="104" r="10" fill="#ffffff" opacity="0.6" />
            <circle cx="160" cy="88" r="5" fill={primary} />
          </g>
        )}

        {/* Gentle Steam Wisps */}
        <g stroke={isTraditional ? '#f6d399' : '#a8a29e'} strokeWidth="1.6" fill="none" opacity="0.45" strokeLinecap="round">
          <path d="M142 36 Q138 26 144 18" />
          <path d="M160 32 Q156 22 162 14" />
          <path d="M178 36 Q174 26 180 18" />
        </g>
      </svg>
    </div>
  );
}
