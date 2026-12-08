import { Recipe } from '../types/recipe';

/**
 * Verified Wikimedia Commons food photography URLs (CC0 / CC-BY-SA).
 * Used as real dish photos with automatic offline fallback to SVG artwork in RecipeImage.tsx.
 */
const PHOTOS = {
  ghormehSabzi:
    'https://upload.wikimedia.org/wikipedia/commons/0/0b/Ghormeh_sabzi.jpg',
  persianStews:
    'https://upload.wikimedia.org/wikipedia/commons/c/c0/Persische_K%C3%BCche_Hauptspeisen.jpg',
  fesenjan:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Khoresht-e_fesenjan.jpg/250px-Khoresht-e_fesenjan.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  gheimeh:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Gheymeh_stew.jpg/250px-Gheymeh_stew.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  zereshkPolo:
    'https://upload.wikimedia.org/wikipedia/commons/0/02/%D8%B2%D8%B1%D8%B4%DA%A9_%D9%BE%D9%84%D9%88_%2C_%D8%A7%D8%B2%D9%86%D8%A7_%2C_%D8%A7%DB%8C%D8%B1%D8%A7%D9%86_%2C_1392_Zereshk_Polo%2C_Azna%2C_Iran.jpg',
  baghaliPolo:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Baghala_polo.jpg/250px-Baghala_polo.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  tahchin:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Tachin.jpg/250px-Tachin.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  kashkBademjan:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Kashk-o_Bademjan.jpg/1280px-Kashk-o_Bademjan.jpg',
  mirzaGhasemi:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Mirza-Qasemi_dish.jpg/250px-Mirza-Qasemi_dish.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  olivieh:
    'https://upload.wikimedia.org/wikipedia/commons/f/f0/Persian_Salad_Olivieh_3.jpg',
  shiraziSalad:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/%D8%B3%D8%A7%D9%84%D8%A7%D8%AF_%D8%B4%DB%8C%D8%B1%D8%A7%D8%B2%DB%8C.jpg/250px-%D8%B3%D8%A7%D9%84%D8%A7%D8%AF_%D8%B4%DB%8C%D8%B1%D8%A7%D8%B2%DB%8C.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  omelette:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/FoodOmelete.jpg/250px-FoodOmelete.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  joojehKabab:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Isfahan_1220532_nevit.jpg/330px-Isfahan_1220532_nevit.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  kababKoobideh:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Kabab_koobideh_bbq_persian_food.jpg/250px-Kabab_koobideh_bbq_persian_food.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  kebabBakhtyari:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Kebab_Bakhtyari.jpg/330px-Kebab_Bakhtyari.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  abgoosht:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Dizi.jpg/250px-Dizi.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  ashReshteh:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Ash_Reshteh.JPG/250px-Ash_Reshteh.JPG?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  lentilSoup:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/EgFoodLentilSoup.jpg/250px-EgFoodLentilSoup.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  warmSoup:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Ezogelin_soup%2C_bread%2C_and_water.jpg/250px-Ezogelin_soup%2C_bread%2C_and_water.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  kukuSabzi:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Kuku_Sabzi_%28Iranian_food%29.jpg/250px-Kuku_Sabzi_%28Iranian_food%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  cutlet:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/A_tray_of_Italian-American_style_chicken_cutlets.jpg/250px-A_tray_of_Italian-American_style_chicken_cutlets.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  pasta:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Spaghettoni.jpg/250px-Spaghettoni.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  sandwich:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Club_sandwich_at_Caf%C3%A9_Picnic.jpg/250px-Club_sandwich_at_Caf%C3%A9_Picnic.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
};

const KEYWORD_PHOTO_RULES: Array<{ keywords: string[]; url: string }> = [
  { keywords: ['قورمه', 'قرمه', 'ghormeh'], url: PHOTOS.ghormehSabzi },
  { keywords: ['فسنجان', 'فسنجون', 'fesenjan'], url: PHOTOS.fesenjan },
  { keywords: ['قیمه', 'gheimeh'], url: PHOTOS.gheimeh },
  { keywords: ['زرشک', 'zereshk'], url: PHOTOS.zereshkPolo },
  { keywords: ['ته‌چین', 'ته چین', 'tahchin'], url: PHOTOS.tahchin },
  {
    keywords: ['باقالی', 'باقلا', 'سبزی پلو', 'شوید', 'baghali', 'sabzi polo'],
    url: PHOTOS.baghaliPolo,
  },
  { keywords: ['کشک بادمجان', 'حلیم بادمجان', 'kashk'], url: PHOTOS.kashkBademjan },
  { keywords: ['میرزا قاسمی', 'mirza'], url: PHOTOS.mirzaGhasemi },
  { keywords: ['الویه', 'olivieh'], url: PHOTOS.olivieh },
  { keywords: ['شیرازی', 'shirazi'], url: PHOTOS.shiraziSalad },
  { keywords: ['جوجه', 'joojeh', 'jujeh'], url: PHOTOS.joojehKabab },
  { keywords: ['کوبیده', 'کباب تابه', 'koobideh'], url: PHOTOS.kababKoobideh },
  { keywords: ['آبگوشت', 'دیزی', 'abgoosht', 'dizi'], url: PHOTOS.abgoosht },
  { keywords: ['آش', 'ash '], url: PHOTOS.ashReshteh },
  { keywords: ['عدسی', 'عدس', 'lentil', 'adasi'], url: PHOTOS.lentilSoup },
  { keywords: ['کتلت', 'شامی', 'کوفته', 'kotlet', 'cutlet'], url: PHOTOS.cutlet },
  { keywords: ['کوکو', 'kuku'], url: PHOTOS.kukuSabzi },
];

const STYLE_PHOTO_FALLBACK: Record<Recipe['dishStyle'], string> = {
  stew: PHOTOS.persianStews,
  rice: PHOTOS.zereshkPolo,
  skillet: PHOTOS.omelette,
  soup: PHOTOS.warmSoup,
  kuku: PHOTOS.kukuSabzi,
  kebab: PHOTOS.kebabBakhtyari,
  sandwich: PHOTOS.sandwich,
  pasta: PHOTOS.pasta,
  salad: PHOTOS.olivieh,
  dip: PHOTOS.kashkBademjan,
};

export function getDishPhotoUrl(recipe: Recipe): string {
  const haystack = `${recipe.name} ${recipe.nameEn}`.toLowerCase();
  for (const rule of KEYWORD_PHOTO_RULES) {
    if (rule.keywords.some((kw) => haystack.includes(kw))) {
      return rule.url;
    }
  }
  return STYLE_PHOTO_FALLBACK[recipe.dishStyle] ?? PHOTOS.persianStews;
}
