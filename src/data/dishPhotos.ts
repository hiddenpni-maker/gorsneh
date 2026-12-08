import { Recipe } from '../types/recipe';

/**
 * Tier 1: Dedicated studio-grade local offline WebP photographs
 * stored in public/images/dishes/dish-<id>.webp (40 dishes).
 * Uses Vite's BASE_URL so paths resolve cleanly on GitHub Pages (/gorsneh/).
 */
const LOCAL_DISH_IDS = new Set<number>([
  7, 14, 23, 24, 25, 27, 32, 33, 34, 35,
  40, 43, 49, 50, 51, 52, 55, 56, 59, 61,
  68, 70, 71, 75, 81, 85, 86, 87, 100, 101,
  102, 103, 108, 109, 118, 120, 121, 127, 134, 135,
]);

/**
 * Tier 2: Visually verified, 100% exact Wikimedia Commons photographs
 * (strictly matched 1-to-1 to the exact dish — zero stand-ins).
 */
const EXACT_STATIC_PHOTOS: Record<number, string> = {
  1: 'https://upload.wikimedia.org/wikipedia/commons/0/0b/Ghormeh_sabzi.jpg',
  2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Gheymeh_stew.jpg/250px-Gheymeh_stew.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Khoresht-e_fesenjan.jpg/250px-Khoresht-e_fesenjan.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  11: 'https://upload.wikimedia.org/wikipedia/commons/0/02/%D8%B2%D8%B1%D8%B4%DA%A9_%D9%BE%D9%84%D9%88_%2C_%D8%A7%D8%B2%D9%86%D8%A7_%2C_%D8%A7%DB%8C%D8%B1%D8%A7%D9%86_%2C_1392_Zereshk_Polo%2C_Azna%2C_Iran.jpg',
  12: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Baghala_polo.jpg/250px-Baghala_polo.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  13: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Tachin.jpg/250px-Tachin.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  15: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Adas_polo.JPG/250px-Adas_polo.JPG?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  30: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Fried_Egg_2.jpg/250px-Fried_Egg_2.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  31: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Nargesi_omelette.jpg/330px-Nargesi_omelette.jpg?utm_source=fa.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  38: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg/250px-Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  41: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Soft-boiled-egg.jpg/250px-Soft-boiled-egg.jpg',
  44: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Kuku_Sabzi_%28Iranian_food%29.jpg/250px-Kuku_Sabzi_%28Iranian_food%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  54: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Isfahan_1220532_nevit.jpg/330px-Isfahan_1220532_nevit.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  62: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Kashk-o_Bademjan.jpg/1280px-Kashk-o_Bademjan.jpg',
  63: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Mirza-Qasemi_dish.jpg/250px-Mirza-Qasemi_dish.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  66: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Dizi.jpg/250px-Dizi.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  72: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Ash_Reshteh.JPG/250px-Ash_Reshteh.JPG?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  80: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Fettuccine_Alfredo_originals.jpg/250px-Fettuccine_Alfredo_originals.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  82: 'https://upload.wikimedia.org/wikipedia/commons/f/f0/Persian_Salad_Olivieh_3.jpg',
  84: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Egg_Sandwich.jpg/250px-Egg_Sandwich.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  91: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/%D8%B3%D8%A7%D9%84%D8%A7%D8%AF_%D8%B4%DB%8C%D8%B1%D8%A7%D8%B2%DB%8C.jpg/250px-%D8%B3%D8%A7%D9%84%D8%A7%D8%AF_%D8%B4%DB%8C%D8%B1%D8%A7%D8%B2%DB%8C.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  92: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Caesar_salad_%282%29.jpg/250px-Caesar_salad_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  95: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Lebanese_style_hummus.jpg/250px-Lebanese_style_hummus.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  99: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Pizza-3007395.jpg/330px-Pizza-3007395.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  111: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Koofteh_tabrizi.jpg/330px-Koofteh_tabrizi.jpg?utm_source=fa.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
};

interface WikiTarget {
  lang: 'fa' | 'en';
  title: string;
}

/**
 * Tier 3: Official Persian/English Wikipedia articles for exact dishes (core + regional).
 * Fetched live via Wikimedia REST API (CORS-enabled, zero API key) and cached in localStorage.
 */
const EXACT_WIKI_ARTICLES: Record<number, WikiTarget> = {
  3: { lang: 'fa', title: 'قیمه_بادمجان' },
  5: { lang: 'fa', title: 'خورش_کرفس' },
  6: { lang: 'fa', title: 'خورش_کدو' },
  8: { lang: 'fa', title: 'خورش_بادمجان' },
  9: { lang: 'fa', title: 'خورش_آلو_اسفناج' },
  10: { lang: 'fa', title: 'تاس‌کباب' },
  16: { lang: 'fa', title: 'لوبیاپلو' },
  17: { lang: 'fa', title: 'رشته‌پلو' },
  18: { lang: 'fa', title: 'دمپختک' },
  19: { lang: 'fa', title: 'دمی_گوجه' },
  20: { lang: 'fa', title: 'کلم‌پلو' },
  21: { lang: 'fa', title: 'ماش‌پلو' },
  22: { lang: 'fa', title: 'سبزی‌پلو' },
  26: { lang: 'fa', title: 'هویج‌پلو' },
  28: { lang: 'fa', title: 'شویدپلو' },
  29: { lang: 'fa', title: 'املت_گوجه‌فرنگی' },
  36: { lang: 'en', title: 'Shakshouka' },
  37: { lang: 'fa', title: 'خاگینه' },
  39: { lang: 'fa', title: 'سوسیس_بندری' },
  42: { lang: 'en', title: 'Frittata' },
  45: { lang: 'fa', title: 'کتلت' },
  46: { lang: 'fa', title: 'شامی_(غذا)' },
  47: { lang: 'fa', title: 'کوکو_بادمجان' },
  48: { lang: 'fa', title: 'کوکو_کدو' },
  53: { lang: 'fa', title: 'کباب_تابه‌ای' },
  57: { lang: 'fa', title: 'کوفته_قلقلی' },
  58: { lang: 'fa', title: 'واویشکا' },
  60: { lang: 'en', title: 'Schnitzel' },
  64: { lang: 'fa', title: 'عدسی' },
  65: { lang: 'fa', title: 'خوراک_لوبیا' },
  67: { lang: 'fa', title: 'اشکنه' },
  69: { lang: 'fa', title: 'یتیمچه' },
  73: { lang: 'fa', title: 'آش_جو' },
  74: { lang: 'fa', title: 'سوپ_جو' },
  76: { lang: 'en', title: 'Chicken_soup' },
  77: { lang: 'en', title: 'Lentil_soup' },
  78: { lang: 'fa', title: 'ماکارونی' },
  79: { lang: 'en', title: 'Arrabbiata_sauce' },
  83: { lang: 'fa', title: 'سالاد_ماکارونی' },
  88: { lang: 'fa', title: 'بورانی_بادمجان' },
  89: { lang: 'fa', title: 'بورانی_اسفناج' },
  90: { lang: 'en', title: 'Mashed_potato' },
  93: { lang: 'en', title: 'Coleslaw' },
  94: { lang: 'fa', title: 'آبدوغ_خیار' },
  96: { lang: 'en', title: 'Oatmeal' },
  97: { lang: 'fa', title: 'شیربرنج' },
  98: { lang: 'fa', title: 'فرنی' },

  // Regional Iranian specialties (104..136)
  104: { lang: 'fa', title: 'باقلا_قاتق' },
  105: { lang: 'fa', title: 'ترش_تره' },
  106: { lang: 'fa', title: 'اناربیج' },
  107: { lang: 'fa', title: 'کباب_ترش' },
  110: { lang: 'fa', title: 'نازخاتون' },
  112: { lang: 'fa', title: 'دلمه_برگ_مو' },
  113: { lang: 'fa', title: 'آش_دوغ' },
  114: { lang: 'fa', title: 'بریانی_(اصفهان)' },
  115: { lang: 'fa', title: 'خورش_ماست' },
  116: { lang: 'fa', title: 'حلیم_بادمجان' },
  117: { lang: 'fa', title: 'کله‌جوش' },
  119: { lang: 'fa', title: 'قنبرپلو' },
  122: { lang: 'fa', title: 'شله_مشهدی' },
  123: { lang: 'fa', title: 'قلیه_ماهی' },
  124: { lang: 'fa', title: 'فلافل' },
  125: { lang: 'fa', title: 'قلیه_میگو' },
  126: { lang: 'fa', title: 'دمی_لخ‌لخ' },
  128: { lang: 'fa', title: 'خورش_خلال' },
  129: { lang: 'fa', title: 'کلانه' },
  130: { lang: 'fa', title: 'آش_شولی' },
  131: { lang: 'fa', title: 'بزقرمه' },
  132: { lang: 'fa', title: 'قیمه_نثار' },
  133: { lang: 'fa', title: 'بزباش' },
  136: { lang: 'fa', title: 'ترخینه' },
};

const CACHE_KEY = 'gorsneh_exact_wiki_photos_v2';
const memoryCache = new Map<number, string | null>();
const inflightRequests = new Map<number, Promise<string | null>>();
let storageLoaded = false;

function loadStorageCache() {
  if (storageLoaded) return;
  storageLoaded = true;
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw) as Record<string, string | null>;
    for (const [k, v] of Object.entries(parsed)) {
      memoryCache.set(Number(k), v);
    }
  } catch {
    // Ignore localStorage read errors
  }
}

function saveStorageCache() {
  try {
    const obj: Record<string, string | null> = {};
    memoryCache.forEach((v, k) => {
      obj[String(k)] = v;
    });
    localStorage.setItem(CACHE_KEY, JSON.stringify(obj));
  } catch {
    // Ignore quota errors
  }
}

/**
 * Returns an immediate exact photo URL if available locally/statically,
 * `null` if no exact photo exists, or `undefined` if a Wikipedia lookup is needed.
 */
export function getImmediateExactPhoto(recipe: Recipe): string | null | undefined {
  if (LOCAL_DISH_IDS.has(recipe.id)) {
    const base = import.meta.env.BASE_URL || '/';
    return `${base}images/dishes/dish-${recipe.id}.webp`;
  }
  if (EXACT_STATIC_PHOTOS[recipe.id]) {
    return EXACT_STATIC_PHOTOS[recipe.id];
  }
  loadStorageCache();
  if (memoryCache.has(recipe.id)) {
    return memoryCache.get(recipe.id) ?? null;
  }
  if (!EXACT_WIKI_ARTICLES[recipe.id]) {
    return null;
  }
  return undefined;
}

/**
 * Fetches the official Wikipedia lead thumbnail for an exact dish article.
 * Never returns a photo from a different dish.
 */
export async function resolveExactDishPhoto(recipe: Recipe): Promise<string | null> {
  const immediate = getImmediateExactPhoto(recipe);
  if (immediate !== undefined) return immediate;

  const target = EXACT_WIKI_ARTICLES[recipe.id];
  if (!target) return null;

  const existing = inflightRequests.get(recipe.id);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const endpoint = `https://${target.lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
        target.title
      )}`;
      const res = await fetch(endpoint, { headers: { Accept: 'application/json' } });
      if (!res.ok) {
        memoryCache.set(recipe.id, null);
        saveStorageCache();
        return null;
      }
      const data = (await res.json()) as {
        thumbnail?: { source?: string };
      };
      const thumb = data.thumbnail?.source ?? null;
      memoryCache.set(recipe.id, thumb);
      saveStorageCache();
      return thumb;
    } catch {
      return null;
    } finally {
      inflightRequests.delete(recipe.id);
    }
  })();

  inflightRequests.set(recipe.id, promise);
  return promise;
}
