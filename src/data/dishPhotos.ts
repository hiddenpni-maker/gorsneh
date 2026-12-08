import { Recipe } from '../types/recipe';

/**
 * Verified Wikimedia Commons food photography URLs (CC0 / CC-BY-SA).
 * Mapped explicitly by recipe ID (1..103) to prevent keyword collisions
 * (e.g., "Dampokhtak Shirazi" never matches "Salad Shirazi", and
 * "Kuku Sibzamini" never shows green "Kuku Sabzi").
 */
const PHOTOS = {
  // Stews
  ghormehSabzi:
    'https://upload.wikimedia.org/wikipedia/commons/0/0b/Ghormeh_sabzi.jpg',
  persianStews:
    'https://upload.wikimedia.org/wikipedia/commons/c/c0/Persische_K%C3%BCche_Hauptspeisen.jpg',
  fesenjan:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Khoresht-e_fesenjan.jpg/250px-Khoresht-e_fesenjan.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  gheimeh:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Gheymeh_stew.jpg/250px-Gheymeh_stew.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  koofteh:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/38/Koofteh_tabrizi.jpg/330px-Koofteh_tabrizi.jpg?utm_source=fa.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  eggplantSkillet:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Eggplant_and_green_pepper_%C5%9Fak%C5%9Fuka_%28shakshuka%29.jpg/250px-Eggplant_and_green_pepper_%C5%9Fak%C5%9Fuka_%28shakshuka%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',

  // Rice dishes (distinct photos per rice type)
  zereshkPolo:
    'https://upload.wikimedia.org/wikipedia/commons/0/02/%D8%B2%D8%B1%D8%B4%DA%A9_%D9%BE%D9%84%D9%88_%2C_%D8%A7%D8%B2%D9%86%D8%A7_%2C_%D8%A7%DB%8C%D8%B1%D8%A7%D9%86_%2C_1392_Zereshk_Polo%2C_Azna%2C_Iran.jpg',
  baghaliPolo:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/Baghala_polo.jpg/250px-Baghala_polo.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  tahchin:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Tachin.jpg/250px-Tachin.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  adasPolo:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Adas_polo.JPG/250px-Adas_polo.JPG?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  tomatoRice:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Jollof_Rice_with_Stew.jpg/250px-Jollof_Rice_with_Stew.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  saffronYellowRice:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Arroz-con-Pollo.jpg/250px-Arroz-con-Pollo.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',

  // Egg, Omelette, Potato & Skillet dishes (distinct per dish)
  tomatoEggs:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/%E7%95%AA%E8%8C%84%E7%82%92%E8%9B%8B2.PNG/330px-%E7%95%AA%E8%8C%84%E7%82%92%E8%9B%8B2.PNG?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  friedEgg:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Fried_Egg_2.jpg/250px-Fried_Egg_2.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  boiledEgg:
    'https://upload.wikimedia.org/wikipedia/commons/thumb/c/cc/Soft-boiled-egg.jpg/250px-Soft-boiled-egg.jpg',
  nargesi:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Nargesi_omelette.jpg/330px-Nargesi_omelette.jpg?utm_source=fa.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  homeFries:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Flickr_lifeontheedge_3672951574--Home_fried_potatoes.jpg/250px-Flickr_lifeontheedge_3672951574--Home_fried_potatoes.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  omeletteFolded:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/FoodOmelete.jpg/250px-FoodOmelete.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  pancake:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg/250px-Foodiesfeed.com_pouring-honey-on-pancakes-with-walnuts.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',

  // Kuku, Kotlet & Kebabs
  potatoKuku:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d1/Mmm..._sliders_and_deep_fried_hash_browns_%287958927842%29.jpg/250px-Mmm..._sliders_and_deep_fried_hash_browns_%287958927842%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  kukuSabzi:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Kuku_Sabzi_%28Iranian_food%29.jpg/250px-Kuku_Sabzi_%28Iranian_food%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  cutlet:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/A_tray_of_Italian-American_style_chicken_cutlets.jpg/250px-A_tray_of_Italian-American_style_chicken_cutlets.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  joojehKabab:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Isfahan_1220532_nevit.jpg/330px-Isfahan_1220532_nevit.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  kababKoobideh:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Kabab_koobideh_bbq_persian_food.jpg/250px-Kabab_koobideh_bbq_persian_food.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  kebabBakhtyari:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Kebab_Bakhtyari.jpg/330px-Kebab_Bakhtyari.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',

  // Soups, Ash, Abgoosht & Eshkeneh
  abgoosht:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Dizi.jpg/250px-Dizi.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  ashReshteh:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Ash_Reshteh.JPG/250px-Ash_Reshteh.JPG?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  eshkeneh:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/%D8%A7%D8%B4%DA%A9%D9%86%D9%87_%D8%AE%D9%88%D8%B1%D8%A7%DA%A9_%D8%A7%DB%8C%D8%B1%D8%A7%D9%86%DB%8C.jpg/250px-%D8%A7%D8%B4%DA%A9%D9%86%D9%87_%D8%AE%D9%88%D8%B1%D8%A7%DA%A9_%D8%A7%DB%8C%D8%B1%D8%A7%D9%86%DB%8C.jpg?utm_source=fa.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  lentilSoup:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/EgFoodLentilSoup.jpg/250px-EgFoodLentilSoup.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  tomatoSoup:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Tomato_soup%2C_plant-based_%2844040252791%29.jpg/250px-Tomato_soup%2C_plant-based_%2844040252791%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  warmSoup:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Ezogelin_soup%2C_bread%2C_and_water.jpg/250px-Ezogelin_soup%2C_bread%2C_and_water.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  porridge:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/Oatmeal_%281%29.jpg/250px-Oatmeal_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',

  // Pasta, Pizza, Salads, Sandwiches & Dips
  bolognese:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4d/Tagliatelle_al_rag%C3%B9_%28image_modified%29.jpg/250px-Tagliatelle_al_rag%C3%B9_%28image_modified%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  alfredo:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Fettuccine_Alfredo_originals.jpg/250px-Fettuccine_Alfredo_originals.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  pastaPlain:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Spaghettoni.jpg/250px-Spaghettoni.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  pizza:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Pizza-3007395.jpg/330px-Pizza-3007395.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  olivieh:
    'https://upload.wikimedia.org/wikipedia/commons/f/f0/Persian_Salad_Olivieh_3.jpg',
  potatoSalad:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e9/Potato_salad_%281%29.jpg/250px-Potato_salad_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  shiraziSalad:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4b/%D8%B3%D8%A7%D9%84%D8%A7%D8%AF_%D8%B4%DB%8C%D8%B1%D8%A7%D8%B2%DB%8C.jpg/250px-%D8%B3%D8%A7%D9%84%D8%A7%D8%AF_%D8%B4%DB%8C%D8%B1%D8%A7%D8%B2%DB%8C.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  caesarSalad:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Caesar_salad_%282%29.jpg/250px-Caesar_salad_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  eggSandwich:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Egg_Sandwich.jpg/250px-Egg_Sandwich.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  clubSandwich:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/51/Club_sandwich_at_Caf%C3%A9_Picnic.jpg/250px-Club_sandwich_at_Caf%C3%A9_Picnic.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  tunaSandwich:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Tuna_fish_sandwiches_for_the_National_School_Lunch_Program_%281%29.jpg/250px-Tuna_fish_sandwiches_for_the_National_School_Lunch_Program_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
  kashkBademjan:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/93/Kashk-o_Bademjan.jpg/1280px-Kashk-o_Bademjan.jpg',
  mirzaGhasemi:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Mirza-Qasemi_dish.jpg/250px-Mirza-Qasemi_dish.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  hummus:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Lebanese_style_hummus.jpg/250px-Lebanese_style_hummus.jpg?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail',
  dolma:
    'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Speca_te_mbushura_me_mish.JPG/250px-Speca_te_mbushura_me_mish.JPG?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=thumbnail',
};

const RECIPE_PHOTO_BY_ID: Record<number, string> = {
  // 1..10 Stews
  1: PHOTOS.ghormehSabzi,      // قورمه‌سبزی اصیل ایرانی
  2: PHOTOS.gheimeh,           // خورشت قیمه سیب‌زمینی
  3: PHOTOS.gheimeh,           // خورشت قیمه بادمجان
  4: PHOTOS.fesenjan,          // خورشت فسنجان اصیل
  5: PHOTOS.ghormehSabzi,      // خورشت کرفس و سبزی
  6: PHOTOS.persianStews,      // خورشت کدو و مرغ مجلسی
  7: PHOTOS.persianStews,      // خورشت قارچ و مرغ خامه‌ای/زعفرانی
  8: PHOTOS.eggplantSkillet,   // خورشت بادمجان و مرغ
  9: PHOTOS.ghormehSabzi,      // خورشت اسفناج و آلو
  10: PHOTOS.abgoosht,         // تاس‌کباب سنتی

  // 11..28 Rice dishes
  11: PHOTOS.zereshkPolo,      // زرشک‌پلو با مرغ مجلسی
  12: PHOTOS.baghaliPolo,      // باقالی‌پلو با مرغ یا گوشت
  13: PHOTOS.tahchin,          // ته‌چین مرغ زعفرانی
  14: PHOTOS.tomatoRice,       // استانبولی پلو (دمی سیب‌زمینی)
  15: PHOTOS.adasPolo,         // عدس‌پلو مجلسی
  16: PHOTOS.tomatoRice,       // لوبیاپلو شیرازی و تهرانی
  17: PHOTOS.adasPolo,         // رشته‌پلو سنتی با پیازداغ
  18: PHOTOS.saffronYellowRice,// دمپختک شیرازی و تهرانی
  19: PHOTOS.tomatoRice,       // دمی گوجه‌فرنگی
  20: PHOTOS.baghaliPolo,      // کلم‌پلو شیرازی
  21: PHOTOS.adasPolo,         // ماش‌پلو مقوی
  22: PHOTOS.baghaliPolo,      // سبزی‌پلو با ماهی سرخ‌شده
  23: PHOTOS.baghaliPolo,      // تن ماهی با شویدپلو
  24: PHOTOS.friedEgg,         // برنج و تخم‌مرغ (پلو نیمرو فوری)
  25: PHOTOS.saffronYellowRice,// پلو با مرغ ریش‌ریش و پیازداغ
  26: PHOTOS.saffronYellowRice,// هویج‌پلو با مرغ یا گوشت
  27: PHOTOS.tomatoRice,       // گوجه‌پلو سریع
  28: PHOTOS.baghaliPolo,      // شویدپلو با تخم‌مرغ یا تن ماهی

  // 29..42 Egg, Skillet & Breakfast dishes
  29: PHOTOS.tomatoEggs,       // املت گوجه‌فرنگی قهوه‌خانه‌ای
  30: PHOTOS.friedEgg,         // نیمرو کلاسیک کره‌ای
  31: PHOTOS.nargesi,          // نرگسی اسفناج سنتی
  32: PHOTOS.homeFries,        // سیب‌زمینی تخم‌مرغی (دوپیازه فوری)
  33: PHOTOS.omeletteFolded,   // قارچ و تخم‌مرغ (املت قارچ و پنیر)
  34: PHOTOS.tomatoEggs,       // سوسیس تخم‌مرغ فوری
  35: PHOTOS.homeFries,        // سیب‌زمینی سرخ‌کرده با تخم‌مرغ و پنیر
  36: PHOTOS.tomatoEggs,       // املت گوجه و فلفل دلمه‌ای (شاکشوکا)
  37: PHOTOS.pancake,          // خاگینه خرما یا ساده صبحانه
  38: PHOTOS.pancake,          // پنکیک سریع خانگی
  39: PHOTOS.tomatoEggs,       // سوسیس بندری تند و خوشمزه
  40: PHOTOS.homeFries,        // خوراک قارچ و سیر رستورانی
  41: PHOTOS.boiledEgg,        // تخم‌مرغ آب‌پز با سیب‌زمینی و کره
  42: PHOTOS.omeletteFolded,   // فریتاتای سبزیجات تابه‌ای

  // 43..52 Kuku & Kotlet
  43: PHOTOS.potatoKuku,       // کوکو سیب‌زمینی طلایی
  44: PHOTOS.kukuSabzi,        // کوکو سبزی مجلسی
  45: PHOTOS.cutlet,           // کتلت گوشت و سیب‌زمینی
  46: PHOTOS.cutlet,           // شامی لپه سنتی
  47: PHOTOS.eggplantSkillet,  // کوکو بادمجان خوشمزه
  48: PHOTOS.potatoKuku,       // کوکو کدو سبز رژیمی
  49: PHOTOS.cutlet,           // کتلت مرغ و سیب‌زمینی ترد
  50: PHOTOS.potatoKuku,       // کوکو عدس گیاهی و مقوی
  51: PHOTOS.potatoKuku,       // کوکو قارچ و سیب‌زمینی
  52: PHOTOS.potatoKuku,       // کوکو ذرت و پنیر بچه‌پسند

  // 53..61 Kebabs & Pan Meats
  53: PHOTOS.kababKoobideh,    // کباب تابه‌ای مجلسی با گوجه
  54: PHOTOS.joojehKabab,      // جوجه تابه‌ای زعفرانی
  55: PHOTOS.joojehKabab,      // مرغ و سیب‌زمینی تابه‌ای
  56: PHOTOS.persianStews,     // خوراک مرغ مجلسی با هویج
  57: PHOTOS.koofteh,          // کوفته قلقلی با سس گوجه و سیب‌زمینی
  58: PHOTOS.koofteh,          // واویشکا شمالی
  59: PHOTOS.homeFries,        // خوراک تن ماهی و سیب‌زمینی تند
  60: PHOTOS.cutlet,           // شنیتسل مرغ خانگی ترد
  61: PHOTOS.joojehKabab,      // خوراک جوجه‌چینی/مرغ و فلفل دلمه‌ای

  // 62..77 Dips, Soups, Ash & Legumes
  62: PHOTOS.kashkBademjan,    // کشک بادمجان اصیل
  63: PHOTOS.mirzaGhasemi,     // میرزا قاسمی گیلانی
  64: PHOTOS.lentilSoup,       // عدسی لعاب‌دار و مجلسی
  65: PHOTOS.tomatoSoup,       // خوراک لوبیا چیتی قارچ‌دار
  66: PHOTOS.abgoosht,         // آبگوشت سنتی (دیزی خانگی)
  67: PHOTOS.eshkeneh,         // اشکنه پیازداغ و تخم‌مرغ
  68: PHOTOS.abgoosht,         // نخودآب سنتی و مقوی
  69: PHOTOS.eggplantSkillet,  // خوراک بادمجان و گوجه (یتیمچه)
  70: PHOTOS.eggplantSkillet,  // خوراک کدو سبز و گوجه رژیمی
  71: PHOTOS.lentilSoup,       // خوراک عدس و سیب‌زمینی سریع
  72: PHOTOS.ashReshteh,       // آش رشته اصیل ایرانی
  73: PHOTOS.ashReshteh,       // آش جو مقوی
  74: PHOTOS.tomatoSoup,       // سوپ جو قرمز رستورانی
  75: PHOTOS.porridge,         // سوپ جو سفید (سوپ شیر و قارچ)
  76: PHOTOS.warmSoup,         // سوپ مرغ و ورمیشل
  77: PHOTOS.warmSoup,         // سوپ عدس قرمز ترکیه‌ای/ایرانی

  // 78..81 Pasta
  78: PHOTOS.bolognese,        // ماکارونی ایرانی با ته‌دیگ سیب‌زمینی
  79: PHOTOS.bolognese,        // پاستا پنه با سس رب و سیر
  80: PHOTOS.alfredo,          // پاستا آلفردو خانگی با شیر و مرغ
  81: PHOTOS.pastaPlain,       // ماکارونی تن ماهی سریع

  // 82..94 Salads, Sandwiches & Cold Dips
  82: PHOTOS.olivieh,          // سالاد الویه خانگی مجلسی
  83: PHOTOS.potatoSalad,      // سالاد ماکارونی خنک
  84: PHOTOS.eggSandwich,      // ساندویچ تخم‌مرغ آب‌پز و سبزیجات
  85: PHOTOS.clubSandwich,     // ساندویچ پنیر، گردو و سبزی
  86: PHOTOS.clubSandwich,     // ساندویچ مرغ و قارچ پنیری
  87: PHOTOS.tunaSandwich,     // ساندویچ کالباس و پنیر تنوری
  88: PHOTOS.kashkBademjan,    // بورانی بادمجان کبابی
  89: PHOTOS.nargesi,          // بورانی اسفناج و ماست
  90: PHOTOS.hummus,           // پوره سیب‌زمینی کره‌ای لطیف
  91: PHOTOS.shiraziSalad,     // سالاد شیرازی و نخود پروتئینی
  92: PHOTOS.caesarSalad,      // سالاد سزار خانگی با مرغ گریل
  93: PHOTOS.potatoSalad,      // سالاد کلم و هویج (کلسلاو خانگی)
  94: PHOTOS.shiraziSalad,     // ماست و خیار و گردو (آب‌دوغ خیار فوری)

  // 95..103 Extra Dips, Desserts, Pizza & Skillets
  95: PHOTOS.hummus,           // حمص خانگی سریع
  96: PHOTOS.porridge,         // حلیم جو دوسر یا گندم فوری
  97: PHOTOS.porridge,         // شیربرنج سنتی ایرانی
  98: PHOTOS.porridge,         // فرنی آرد برنج یا آرد ساده
  99: PHOTOS.pizza,            // پیتزای تابه‌ای فوری بدون فر
  100: PHOTOS.homeFries,       // گراتن سیب‌زمینی و مرغ تابه‌ای
  101: PHOTOS.dolma,           // خوراک لوبیا سبز و هویج
  102: PHOTOS.nargesi,         // املت اسفناج و پنیر صبحانه
  103: PHOTOS.eggplantSkillet, // خوراک نخود و قارچ
};

const STYLE_PHOTO_FALLBACK: Record<Recipe['dishStyle'], string> = {
  stew: PHOTOS.persianStews,
  rice: PHOTOS.saffronYellowRice,
  skillet: PHOTOS.tomatoEggs,
  soup: PHOTOS.warmSoup,
  kuku: PHOTOS.potatoKuku,
  kebab: PHOTOS.kebabBakhtyari,
  sandwich: PHOTOS.eggSandwich,
  pasta: PHOTOS.bolognese,
  salad: PHOTOS.olivieh,
  dip: PHOTOS.kashkBademjan,
};

export function getDishPhotoUrl(recipe: Recipe): string {
  return (
    RECIPE_PHOTO_BY_ID[recipe.id] ??
    STYLE_PHOTO_FALLBACK[recipe.dishStyle] ??
    PHOTOS.persianStews
  );
}
