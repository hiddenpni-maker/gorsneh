import { Recipe } from '../types/recipe';

export const recipesData: Recipe[] = [
  {
    "id": 1,
    "name": "قورمه‌سبزی اصیل ایرانی",
    "nameEn": "Authentic Ghormeh Sabzi",
    "category": "خورشت‌ها",
    "categoryEn": "Persian Stews",
    "mainIngredients": [
      "سبزی",
      "لوبیا",
      "گوشت خورشتی",
      "پیاز",
      "برنج"
    ],
    "optionalIngredients": [
      "روغن",
      "سیر"
    ],
    "timeMinutes": 120,
    "prepMinutes": 25,
    "cookMinutes": 95,
    "budgetLevel": "متوسط",
    "difficulty": "متوسط",
    "baseServings": 4,
    "servingWeightGrams": 340,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 162,
      "protein": 10.5,
      "carbs": 11.2,
      "fat": 8.4,
      "fiber": 3.8
    },
    "ingredients": [
      {
        "name": "سبزی قورمه",
        "nameEn": "Ghormeh Herbs",
        "amount": "500 گرم",
        "amountEn": "500g"
      },
      {
        "name": "گوشت خورشتی",
        "nameEn": "Stew Beef/Lamb",
        "amount": "350 گرم",
        "amountEn": "350g"
      },
      {
        "name": "لوبیا قرمز یا چیتی",
        "nameEn": "Kidney/Pinto Beans",
        "amount": "0.75 پیمانه",
        "amountEn": "0.75 cup"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "4 قاشق غذاخوری",
        "amountEn": "4 tbsp"
      },
      {
        "name": "برنج",
        "nameEn": "Basmati Rice",
        "amount": "3 پیمانه",
        "amountEn": "3 cups"
      }
    ],
    "steps": [
      "لوبیا را از شب قبل خیس کرده و دو بار آبش را عوض کنید تا نفخ آن گرفته شود.",
      "پیاز نگینی را در روغن تفت دهید تا طلایی شود، سپس گوشت خورشتی و زردچوبه را اضافه کرده و ۵ دقیقه تفت دهید تا تغییر رنگ دهد.",
      "لوبیا و ۴ لیوان آب جوش اضافه کنید و با حرارت ملایم ۱ ساعت بپزید تا گوشت نیم‌پز شود.",
      "سبزی قورمه را با روغن روی حرارت ملایم خوب سرخ کنید تا رنگش سبز تیره و خوش‌عطر شود و همراه با لیموعمانی خیس‌خورده به قابلمه اضافه کنید.",
      "نمک و فلفل سیاه را در ۳۰ دقیقه آخر بزنید و اجازه دهید خورشت با شعله بسیار کم جا بیفتد و روغن بیندازد، سپس با برنج زعفرانی سرو کنید."
    ],
    "stepsEn": [
      "Soak kidney or pinto beans overnight, changing water twice to improve digestibility.",
      "Sauté finely diced onions until golden, then sear stewing beef/lamb with turmeric for 5 minutes.",
      "Add drained beans and 4 cups boiling water; simmer gently covered for 1 hour until meat is half-tender.",
      "Slowly fry finely chopped herbs (parsley, cilantro, chives, fenugreek) until deep dark green, then add with pierced dried limes to the pot.",
      "Season with salt and pepper in the final 30 minutes and simmer very low until rich oil rises to the top; serve over saffron rice."
    ],
    "chefNote": "در ۲۰ دقیقه آخر دو تکه یخ کوچک داخل قابلمه بیندازید تا شوک دمایی باعث روغن انداختن مجلسی خورشت شود.",
    "chefNoteEn": "Drop two small ice cubes in the final 20 minutes to help the rich emerald oil separate beautifully.",
    "economicTip": "می‌توانید قورمه‌سبزی را با قارچ یا مرغ هم بپزید که هزینه را تا نصف کاهش می‌دهد.",
    "economicTipEn": "You can make a budget-friendly version with chicken thighs or mushrooms for half the cost.",
    "substitutes": [
      "در نبود گوشت قرمز از سینه/ران مرغ یا قارچ خردشده استفاده کنید.",
      "به جای لیموعمانی از ۲ قاشق آبغوره یا آبلیمو در انتها استفاده کنید."
    ],
    "substitutesEn": [
      "Swap red meat for chicken or hearty mushrooms.",
      "Use 2 tbsp sour grape juice (abghooreh) or lemon juice if you lack dried limes."
    ],
    "visualPalette": [
      "#1E4D2B",
      "#2E6F40",
      "#D97706"
    ],
    "dishStyle": "stew",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": false
  },
  {
    "id": 2,
    "name": "خورشت قیمه سیب‌زمینی",
    "nameEn": "Khoresh Gheimeh (Split Pea Stew)",
    "category": "خورشت‌ها",
    "categoryEn": "Persian Stews",
    "mainIngredients": [
      "لپه",
      "گوشت خورشتی",
      "پیاز",
      "رب",
      "سیب‌زمینی",
      "برنج"
    ],
    "optionalIngredients": [
      "روغن",
      "گوجه"
    ],
    "timeMinutes": 95,
    "prepMinutes": 20,
    "cookMinutes": 75,
    "budgetLevel": "متوسط",
    "difficulty": "متوسط",
    "baseServings": 4,
    "servingWeightGrams": 350,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 174,
      "protein": 9.8,
      "carbs": 16.5,
      "fat": 7.6,
      "fiber": 4.1
    },
    "ingredients": [
      {
        "name": "لپه",
        "nameEn": "Yellow Split Peas",
        "amount": "0.75 پیمانه",
        "amountEn": "0.75 cup"
      },
      {
        "name": "گوشت خورشتی",
        "nameEn": "Stew Meat",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "2 عدد متوسط",
        "amountEn": "2 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "رب گوجه‌فرنگی",
        "nameEn": "Tomato Paste",
        "amount": "2.5 قاشق غذاخوری",
        "amountEn": "2.5 tbsp"
      },
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "3 پیمانه",
        "amountEn": "3 cups"
      }
    ],
    "steps": [
      "لپه را ۳۰ دقیقه در آب ولرم بخیسانید و پیاز را نگینی خرد کرده در روغن تفت دهید تا طلایی شود.",
      "گوشت خورشتی را با زردچوبه اضافه کرده تفت دهید، سپس لپه شسته‌شده را ۵ دقیقه همراه گوشت تفت دهید تا در پخت وا نرود.",
      "رب گوجه‌فرنگی را خوب سرخ کنید تا بوی خامی‌اش برود، سپس ۴ لیوان آب جوش بریزید و ۱ ساعت با حرارت ملایم بپزید.",
      "لیمو عمانی سوراخ‌شده، کمی دارچین، زعفران دم‌کرده و نمک را در ۲۰ دقیقه آخر اضافه کنید تا خورشت جا بیفتد.",
      "سیب‌زمینی‌ها را خلالی نازک کرده و در روغن داغ طلایی و ترد سرخ کنید و هنگام سرو روی خورشت بچینید."
    ],
    "stepsEn": [
      "Soak yellow split peas for 30 minutes and sauté diced onions in oil until golden.",
      "Brown stew meat with turmeric, then sauté drained split peas for 5 minutes so they hold their shape.",
      "Bloom tomato paste in the pot until glossy red, pour in 4 cups boiling water, and simmer gently for 1 hour.",
      "Add pierced dried limes, a pinch of cinnamon, brewed saffron, and salt during the last 20 minutes.",
      "Fry thin matchstick potatoes until golden and crisp, then pile them on top right before serving over rice."
    ],
    "chefNote": "تفت دادن ۵ دقیقه‌ای لپه قبل از ریختن آب، راز اصلی وا نرفتن لپه در قیمه است.",
    "chefNoteEn": "Sautéing split peas for 5 minutes before adding water prevents them from turning mushy.",
    "economicTip": "برای نسخه اقتصادی‌تر و سریع‌تر از گوشت چرخ‌کرده قلقلی یا قارچ استفاده کنید.",
    "economicTipEn": "Use mini ground-beef meatballs or mushrooms for a faster, more economical version.",
    "substitutes": [
      "می‌توانید به جای سیب‌زمینی سرخ‌کرده، بادمجان سرخ‌شده بگذارید تا قیمه بادمجان شود.",
      "در نبود لپه از عدس در نسخه فوری استفاده کنید."
    ],
    "substitutesEn": [
      "Top with fried eggplant instead of fries to make Gheimeh Bademjan.",
      "Use lentils in a pinch for a quick weekday twist."
    ],
    "visualPalette": [
      "#B83B1D",
      "#E06D2F",
      "#F4C430"
    ],
    "dishStyle": "stew",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 3,
    "name": "خورشت قیمه بادمجان",
    "nameEn": "Gheimeh Bademjan (Eggplant Stew)",
    "category": "خورشت‌ها",
    "categoryEn": "Persian Stews",
    "mainIngredients": [
      "لپه",
      "بادمجان",
      "پیاز",
      "رب",
      "گوشت خورشتی"
    ],
    "optionalIngredients": [
      "گوجه",
      "روغن",
      "برنج"
    ],
    "timeMinutes": 105,
    "prepMinutes": 25,
    "cookMinutes": 80,
    "budgetLevel": "متوسط",
    "difficulty": "متوسط",
    "baseServings": 4,
    "servingWeightGrams": 345,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 168,
      "protein": 9.2,
      "carbs": 13.8,
      "fat": 8.6,
      "fiber": 4.6
    },
    "ingredients": [
      {
        "name": "بادمجان",
        "nameEn": "Eggplant",
        "amount": "4 عدد قلمی",
        "amountEn": "4 slender"
      },
      {
        "name": "لپه",
        "nameEn": "Split Peas",
        "amount": "0.75 پیمانه",
        "amountEn": "0.75 cup"
      },
      {
        "name": "گوشت خورشتی",
        "nameEn": "Stew Meat",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomato",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      }
    ],
    "steps": [
      "بادمجان‌ها را پوست بگیرید، نمک بزنید و ۳۰ دقیقه استراحت دهید تا تلخی آن برود، سپس بشویید و خشک کنید.",
      "پیاز را تفت داده، گوشت و لپه را با زردچوبه سرخ کنید و رب را تفت دهید و با آب جوش ۱ ساعت بپزید.",
      "بادمجان‌ها را با روغن کم سرخ کنید تا طلایی شوند.",
      "در ۲۰ دقیقه آخر بادمجان‌ها، گوجه‌های نصف‌شده، آبغوره یا لیموعمانی و نمک را روی خورشت بچینید تا به آرامی طعم بگیرند."
    ],
    "stepsEn": [
      "Peel eggplants, salt for 30 minutes to remove bitterness, rinse, and pat thoroughly dry.",
      "Brown onions, meat, turmeric, split peas, and tomato paste; simmer with boiling water for 1 hour.",
      "Pan-fry eggplants in minimal oil until golden brown on all sides.",
      "Nestle fried eggplants and halved tomatoes on top of the stew for the final 20 minutes with sour grape juice and salt."
    ],
    "chefNote": "بعد از چیدن بادمجان روی خورشت دیگر آن را هم نزنید تا بادمجان‌ها سالم و مجلسی بمانند.",
    "chefNoteEn": "Avoid stirring after laying the eggplants on top so they stay intact and tender.",
    "economicTip": "نسخه گیاهی این خورشت بدون گوشت هم فوق‌العاده لذیذ و اقتصادی است.",
    "economicTipEn": "This stew is also deeply flavorful and budget-friendly as a meatless vegetarian dish.",
    "substitutes": [
      "به جای گوشت قرمز می‌توانید از تکه‌های سینه مرغ استفاده کنید."
    ],
    "substitutesEn": [
      "Substitute stewing beef with chicken breast chunks for a lighter meal."
    ],
    "visualPalette": [
      "#7C2D12",
      "#C2410C",
      "#4A1D4A"
    ],
    "dishStyle": "stew",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": false
  },
  {
    "id": 4,
    "name": "خورشت فسنجان اصیل",
    "nameEn": "Khoresh Fesenjan (Walnut & Pomegranate Stew)",
    "category": "خورشت‌ها",
    "categoryEn": "Persian Stews",
    "mainIngredients": [
      "گردو",
      "مرغ",
      "پیاز",
      "برنج"
    ],
    "optionalIngredients": [
      "رب",
      "روغن"
    ],
    "timeMinutes": 110,
    "prepMinutes": 20,
    "cookMinutes": 90,
    "budgetLevel": "آزاد",
    "difficulty": "متوسط",
    "baseServings": 4,
    "servingWeightGrams": 320,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 245,
      "protein": 11.4,
      "carbs": 12.6,
      "fat": 17.8,
      "fiber": 2.9
    },
    "ingredients": [
      {
        "name": "مغز گردو",
        "nameEn": "Ground Walnuts",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "مرغ",
        "nameEn": "Chicken Pieces",
        "amount": "400 گرم",
        "amountEn": "400g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد رنده‌شده",
        "amountEn": "1 grated"
      },
      {
        "name": "برنج",
        "nameEn": "Basmati Rice",
        "amount": "3 پیمانه",
        "amountEn": "3 cups"
      }
    ],
    "steps": [
      "گردو را کاملاً ریز آسیاب کنید تا به روغن بیفتد و در قابلمه خشک روی حرارت خیلی ملایم ۳ دقیقه تفت دهید.",
      "۳ لیوان آب سرد به گردو اضافه کنید و بگذارید ۴۵ دقیقه با حرارت بسیار ملایم بجوشد و روغن بیندازد.",
      "پیاز رنده‌شده را با تکه‌های مرغ و کمی زردچوبه جداگانه تفت دهید و به خورشت اضافه کنید.",
      "رب انار (ملس یا ترش به سلیقه خودتان) و نمک را اضافه کنید و ۳۰ دقیقه دیگر با شعله ملایم بگذارید تا غلیظ و تیره شود."
    ],
    "stepsEn": [
      "Finely grind walnuts until almost paste-like and toast gently in a dry pot for 3 minutes.",
      "Add 3 cups cold water and simmer on very low heat for 45 minutes so walnut oils release naturally.",
      "Sear chicken pieces with grated onion and a pinch of turmeric separately, then add to the pot.",
      "Stir in pomegranate molasses and salt; simmer gently for 30 more minutes until glossy and thick."
    ],
    "chefNote": "ریختن آب سرد (یا چند تکه یخ) به گردو در میانه پخت باعث می‌شود روغن گردو کاملاً جدا شود.",
    "chefNoteEn": "Adding cold water or 2 ice cubes halfway through helps the walnut oil separate cleanly.",
    "economicTip": "می‌توانید از کوفته‌قلقلی گوشت یا مرغ برای حجم بیشتر با گردوی کمتر استفاده کنید.",
    "economicTipEn": "Mini chicken meatballs stretch the servings further while keeping the rich walnut sauce.",
    "substitutes": [
      "اگر مرغ ندارید، با کوفته‌قلقلی گوشت چرخ‌کرده یا نسخه گیاهی با کدو حلوایی عالی می‌شود."
    ],
    "substitutesEn": [
      "Swap chicken for mini beef meatballs or roasted squash for a vegetarian version."
    ],
    "visualPalette": [
      "#4A2511",
      "#6B3410",
      "#B91C1C"
    ],
    "dishStyle": "stew",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 5,
    "name": "خورشت کرفس و سبزی",
    "nameEn": "Khoresh Karafs (Herb & Celery Stew)",
    "category": "خورشت‌ها",
    "categoryEn": "Persian Stews",
    "mainIngredients": [
      "سبزی",
      "گوشت خورشتی",
      "پیاز",
      "برنج"
    ],
    "optionalIngredients": [
      "روغن",
      "سیر"
    ],
    "timeMinutes": 105,
    "prepMinutes": 20,
    "cookMinutes": 85,
    "budgetLevel": "متوسط",
    "difficulty": "متوسط",
    "baseServings": 4,
    "servingWeightGrams": 330,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 148,
      "protein": 10.2,
      "carbs": 8.9,
      "fat": 8.1,
      "fiber": 3.4
    },
    "ingredients": [
      {
        "name": "سبزی (کرفس، جعفری، نعنا)",
        "nameEn": "Celery, Parsley & Mint",
        "amount": "450 گرم",
        "amountEn": "450g"
      },
      {
        "name": "گوشت خورشتی",
        "nameEn": "Stew Meat",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      },
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "3 پیمانه",
        "amountEn": "3 cups"
      }
    ],
    "steps": [
      "پیاز خردشده را تفت داده، گوشت و زردچوبه را سرخ کنید و با ۳.۵ لیوان آب بگذارید ۱ ساعت بپزد.",
      "ساقه‌های کرفس و برگ‌های نعنا و جعفری خردشده را جداگانه در روغن تفت دهید تا عطر نعنا بلند شود.",
      "سبزی و کرفس تفت‌داده را همراه با آبلیمو یا آبغوره به خورشت اضافه کنید.",
      "۳۰ دقیقه دیگر با حرارت ملایم بپزید و نمک بزنید تا کاملاً جا بیفتد."
    ],
    "stepsEn": [
      "Sauté onions, brown stew meat with turmeric, and simmer in 3.5 cups water for 1 hour.",
      "Separately sauté chopped celery stalks, fresh parsley, and mint in oil until fragrant.",
      "Add sautéed herbs and celery to the pot along with lemon juice or sour grape juice.",
      "Simmer gently for 30 more minutes, adjust salt, and serve with steamed rice."
    ],
    "chefNote": "عطر اصلی خورشت کرفس به نعنا و جعفری تازه است؛ مراقب باشید نعنا نسوزد.",
    "chefNoteEn": "Fresh mint gives Karafs its signature aroma — keep heat medium so it never burns.",
    "economicTip": "استفاده از مرغ به جای گوشت قرمز، این خورشت را سریع‌تر و اقتصادی‌تر می‌کند.",
    "economicTipEn": "Making this stew with chicken halves both the cooking time and cost.",
    "substitutes": [
      "می‌توانید به جای گوشت از مرغ یا لوبیا سفید استفاده کنید."
    ],
    "substitutesEn": [
      "Replace red meat with chicken or white beans."
    ],
    "visualPalette": [
      "#2D5A27",
      "#4E8C3B",
      "#D4A017"
    ],
    "dishStyle": "stew",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": false
  },
  {
    "id": 6,
    "name": "خورشت کدو و مرغ مجلسی",
    "nameEn": "Khoresh Kadoo (Zucchini & Chicken Stew)",
    "category": "خورشت‌ها",
    "categoryEn": "Persian Stews",
    "mainIngredients": [
      "کدو",
      "مرغ",
      "پیاز",
      "رب",
      "گوجه"
    ],
    "optionalIngredients": [
      "روغن",
      "برنج"
    ],
    "timeMinutes": 65,
    "prepMinutes": 15,
    "cookMinutes": 50,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 320,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 132,
      "protein": 11.8,
      "carbs": 9.4,
      "fat": 5.2,
      "fiber": 2.6
    },
    "ingredients": [
      {
        "name": "کدو سبز",
        "nameEn": "Zucchini",
        "amount": "4 عدد",
        "amountEn": "4 medium"
      },
      {
        "name": "مرغ",
        "nameEn": "Chicken",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "1.5 قاشق غذاخوری",
        "amountEn": "1.5 tbsp"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomato",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      }
    ],
    "steps": [
      "پیاز را تفت داده، مرغ را با زردچوبه سرخ کنید و رب تفت‌داده و ۲.۵ لیوان آب اضافه کنید تا ۳۰ دقیقه بپزد.",
      "کدوها را از طول نصف کرده و در تابه با کمی روغن طلایی کنید.",
      "کدوهای سرخ‌شده، گوجه‌های حلقه‌ای و ۲ قاشق آبغوره را روی مرغ بچینید.",
      "۱۵ دقیقه با حرارت کم بپزید تا کدوها نرم شوند اما له نشوند."
    ],
    "stepsEn": [
      "Sauté onion, brown chicken with turmeric, bloom tomato paste, and simmer in 2.5 cups water for 30 minutes.",
      "Halve zucchinis lengthwise and lightly pan-sear until golden.",
      "Arrange seared zucchinis and tomato slices over the chicken with 2 tbsp sour grape juice.",
      "Simmer covered on low heat for 15 minutes until tender without turning mushy."
    ],
    "chefNote": "چاشنی آبغوره و کمی زعفران طعم کدو را از یک خوراک ساده به یک خورشت مجلسی تبدیل می‌کند.",
    "chefNoteEn": "Sour grape juice and a splash of saffron elevate humble zucchini into a royal stew.",
    "economicTip": "کدو سبز در تمام فصول ارزان است و این خورشت بسیار کم‌کالری و رژیمی است.",
    "economicTipEn": "Zucchini is affordable year-round and makes this one of the lightest Persian stews.",
    "substitutes": [
      "بدون مرغ هم با کمی لپه یا عدس یک خورشت گیاهی عالی می‌شود."
    ],
    "substitutesEn": [
      "Make it vegetarian by replacing chicken with cooked split peas or lentils."
    ],
    "visualPalette": [
      "#D97706",
      "#65A30D",
      "#B91C1C"
    ],
    "dishStyle": "stew",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 7,
    "name": "خورشت قارچ و مرغ خامه‌ای/زعفرانی",
    "nameEn": "Saffron Chicken & Mushroom Stew",
    "category": "خورشت‌ها",
    "categoryEn": "Persian Stews",
    "mainIngredients": [
      "مرغ",
      "قارچ",
      "پیاز",
      "رب"
    ],
    "optionalIngredients": [
      "شیر",
      "کره",
      "روغن",
      "برنج"
    ],
    "timeMinutes": 60,
    "prepMinutes": 15,
    "cookMinutes": 45,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 310,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 145,
      "protein": 13.5,
      "carbs": 6.8,
      "fat": 7.1,
      "fiber": 1.8
    },
    "ingredients": [
      {
        "name": "مرغ",
        "nameEn": "Chicken Breast",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "قارچ",
        "nameEn": "Mushrooms",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "1.5 قاشق غذاخوری",
        "amountEn": "1.5 tbsp"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "20 گرم",
        "amountEn": "20g"
      }
    ],
    "steps": [
      "تکه‌های مرغ را با پیاز خلالی و کره تفت دهید تا طلایی شوند.",
      "قارچ ورقه‌شده را با حرارت بالا جداگانه تفت دهید تا آب نیندازد.",
      "رب، زعفران، نمک و فلفل سیاه را به مرغ اضافه کرده با ۱.۵ لیوان آب ۲۰ دقیقه بپزید.",
      "قارچ‌ها را ۱۰ دقیقه آخر اضافه کنید تا سس غلیظ و یکدست شود و با برنج یا نان سرو کنید."
    ],
    "stepsEn": [
      "Sauté cubed chicken with sliced onions and butter until lightly browned.",
      "Separately sear sliced mushrooms over high heat so they brown without steaming.",
      "Add tomato paste, saffron, salt, pepper, and 1.5 cups water; simmer for 20 minutes.",
      "Fold in seared mushrooms for the final 10 minutes until the sauce thickens."
    ],
    "chefNote": "قارچ را حتماً با حرارت زیاد و چند قطره آبلیمو تفت دهید تا سیاه نشود.",
    "chefNoteEn": "Sear mushrooms on high heat with a few drops of lemon juice to keep them bright and firm.",
    "economicTip": "قارچ حجم خورشت را زیاد می‌کند و با مقدار کمتری مرغ ۳ نفر را سیر می‌کند.",
    "economicTipEn": "Mushrooms add hearty volume so less chicken comfortably feeds 3 people.",
    "substitutes": [
      "اگر رب ندارید، نصف لیوان شیر و ۱ قاشق آرد سس سفید فوق‌العاده‌ای می‌سازد."
    ],
    "substitutesEn": [
      "Skip tomato paste and whisk 1 tbsp flour + 1/2 cup milk for a velvety white sauce."
    ],
    "visualPalette": [
      "#B45309",
      "#78350F",
      "#FEF3C7"
    ],
    "dishStyle": "stew",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 8,
    "name": "خورشت بادمجان و مرغ",
    "nameEn": "Chicken & Eggplant Tomato Stew",
    "category": "خورشت‌ها",
    "categoryEn": "Persian Stews",
    "mainIngredients": [
      "بادمجان",
      "مرغ",
      "گوجه",
      "پیاز",
      "رب"
    ],
    "optionalIngredients": [
      "روغن",
      "سیر",
      "برنج"
    ],
    "timeMinutes": 75,
    "prepMinutes": 20,
    "cookMinutes": 55,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 330,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 142,
      "protein": 11.4,
      "carbs": 10.1,
      "fat": 6.4,
      "fiber": 3.5
    },
    "ingredients": [
      {
        "name": "بادمجان",
        "nameEn": "Eggplant",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "مرغ",
        "nameEn": "Chicken",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomato",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "1.5 قاشق غذاخوری",
        "amountEn": "1.5 tbsp"
      }
    ],
    "steps": [
      "بادمجان‌ها را پوست گرفته، نمک زده و پس از ۲۰ دقیقه خشک کرده و کم‌روغن سرخ کنید.",
      "پیاز و سیر را تفت داده، مرغ را سرخ کنید و با رب تفت‌داده و ۲ لیوان آب ۳۰ دقیقه بپزید.",
      "بادمجان‌های سرخ‌شده و گوجه‌های حلقه‌ای را روی مرغ قرار دهید.",
      "با کمی آبغوره و نمک ۱۵ دقیقه دم بگذارید تا روغن بیندازد."
    ],
    "stepsEn": [
      "Peel, salt, dry, and lightly pan-fry eggplants until golden.",
      "Brown onion, garlic, and chicken; stir in tomato paste and 2 cups water and simmer 30 minutes.",
      "Layer fried eggplants and tomato slices gently on top.",
      "Add sour grape juice and salt; simmer covered 15 minutes until rich and glossy."
    ],
    "chefNote": "اضافه کردن ۲ حبه سیر خردشده به سس گوجه عطر بادمجان را دوچندان می‌کند.",
    "chefNoteEn": "Adding 2 cloves of minced garlic to the tomato base elevates the eggplant flavor.",
    "economicTip": "ران مرغ برای این خورشت هم ارزان‌تر است هم آبدارتر می‌ماند.",
    "economicTipEn": "Chicken thighs cost less than breasts and stay juicier in tomato stews.",
    "substitutes": [
      "در نبود مرغ، این خورشت به صورت گیاهی با نخود پخته هم بسیار خوشمزه است."
    ],
    "substitutesEn": [
      "Make it vegetarian by swapping chicken for cooked chickpeas."
    ],
    "visualPalette": [
      "#991B1B",
      "#581C87",
      "#EA580C"
    ],
    "dishStyle": "stew",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 9,
    "name": "خورشت اسفناج و آلو (آلواسفناج)",
    "nameEn": "Persian Spinach & Prune Stew",
    "category": "خورشت‌ها",
    "categoryEn": "Persian Stews",
    "mainIngredients": [
      "اسفناج",
      "مرغ",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "سیر",
      "برنج",
      "رب"
    ],
    "timeMinutes": 70,
    "prepMinutes": 15,
    "cookMinutes": 55,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 320,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 128,
      "protein": 11.2,
      "carbs": 10.8,
      "fat": 4.9,
      "fiber": 3.9
    },
    "ingredients": [
      {
        "name": "اسفناج",
        "nameEn": "Fresh Spinach",
        "amount": "500 گرم",
        "amountEn": "500g"
      },
      {
        "name": "مرغ",
        "nameEn": "Chicken",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "پیاز را تفت داده، مرغ و زردچوبه را سرخ کنید و با ۲.۵ لیوان آب ۳۰ دقیقه بپزید.",
      "اسفناج شسته و درشت خردشده را در تابه با کمی روغن تفت دهید تا آبش کشیده شود.",
      "اسفناج را همراه با چند عدد آلو بخارا (یا کمی آبلیمو) و نمک به مرغ اضافه کنید.",
      "۲۰ دقیقه دیگر با حرارت ملایم بپزید تا خورشت جا بیفتد."
    ],
    "stepsEn": [
      "Sauté onions, brown chicken with turmeric, and simmer in 2.5 cups water for 30 minutes.",
      "Wilt chopped spinach in a separate skillet with a little oil until excess moisture evaporates.",
      "Transfer spinach to the stew along with dried prunes (or lemon juice) and salt.",
      "Simmer gently for 20 minutes until thick and harmonious."
    ],
    "chefNote": "اسفناج را خیلی ریز خرد نکنید تا رنگ سبز و خواص آن در خورشت حفظ شود.",
    "chefNoteEn": "Coarsely chop spinach rather than mincing it so it keeps its vibrant color and body.",
    "economicTip": "یکی از غنی‌ترین منابع آهن خانگی با هزینه بسیار مناسب.",
    "economicTipEn": "One of the most iron-rich, budget-conscious Persian stews.",
    "substitutes": [
      "می‌توانید به جای مرغ از گوشت خورشتی یا لوبیا سفید برای نسخه گیاهی استفاده کنید."
    ],
    "substitutesEn": [
      "Use stew beef or white beans in place of chicken."
    ],
    "visualPalette": [
      "#166534",
      "#4D7C0F",
      "#7C2D12"
    ],
    "dishStyle": "stew",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": false
  },
  {
    "id": 10,
    "name": "تاس‌کباب سنتی",
    "nameEn": "Tas Kebab (Layered Persian Pot Roast)",
    "category": "خورشت‌ها",
    "categoryEn": "Persian Stews",
    "mainIngredients": [
      "سیب‌زمینی",
      "پیاز",
      "هویج",
      "گوجه",
      "گوشت خورشتی"
    ],
    "optionalIngredients": [
      "رب",
      "روغن",
      "نان"
    ],
    "timeMinutes": 95,
    "prepMinutes": 20,
    "cookMinutes": 75,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 350,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 156,
      "protein": 9.6,
      "carbs": 15.2,
      "fat": 6.3,
      "fiber": 3.7
    },
    "ingredients": [
      {
        "name": "گوشت خورشتی",
        "nameEn": "Stew Meat",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "هویج",
        "nameEn": "Carrots",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onions",
        "amount": "2 عدد حلقه‌ای",
        "amountEn": "2 sliced"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomatoes",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      }
    ],
    "steps": [
      "همه سبزیجات را به صورت حلقه‌ای ضخیم برش بزنید.",
      "کف قابلمه کمی روغن بریزید و یک لایه پیاز، سپس گوشت، هویج، سیب‌زمینی و در نهایت گوجه بچینید.",
      "رب را با ۱ لیوان آب جوش، نمک، فلفل، زردچوبه و کمی دارچین حل کرده و روی مواد بریزید.",
      "در قابلمه را با دم‌کنی ببندید و ۱ ساعت روی حرارت ملایم بپزید تا مواد با بخار کاملاً نرم و لعاب‌دار شوند."
    ],
    "stepsEn": [
      "Slice all vegetables into thick, even rounds.",
      "Oil the pot bottom and layer onions, meat, carrots, potatoes, and tomatoes on top.",
      "Whisk tomato paste with 1 cup boiling water, salt, pepper, turmeric, and a pinch of cinnamon; pour over.",
      "Cover tightly and braise on very low heat for 1 hour until fork-tender and saucy."
    ],
    "chefNote": "هیچ‌وقت تاس‌کباب را در حین پخت هم نزنید تا لایه‌های سیب‌زمینی و گوجه سالم بمانند.",
    "chefNoteEn": "Never stir Tas Kebab while braising so the vegetable layers remain intact.",
    "economicTip": "با مرغ هم دقیقاً به همین روش آماده می‌شود و نصف زمان و هزینه می‌برد.",
    "economicTipEn": "Works equally well with chicken pieces at half the time and cost.",
    "substitutes": [
      "می‌توانید به جای گوشت قرمز از تکه‌های مرغ یا بادمجان و کدو (تاس‌کباب گیاهی) استفاده کنید."
    ],
    "substitutesEn": [
      "Swap beef for chicken or make a vegetarian layer pot with eggplant and zucchini."
    ],
    "visualPalette": [
      "#9A3412",
      "#EA580C",
      "#CA8A04"
    ],
    "dishStyle": "stew",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 11,
    "name": "زرشک‌پلو با مرغ مجلسی",
    "nameEn": "Zereshk Polo ba Morgh (Barberry Saffron Rice & Chicken)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "مرغ",
      "زرشک",
      "پیاز",
      "رب"
    ],
    "optionalIngredients": [
      "کره",
      "روغن",
      "هویج",
      "فلفل دلمه‌ای"
    ],
    "timeMinutes": 80,
    "prepMinutes": 20,
    "cookMinutes": 60,
    "budgetLevel": "متوسط",
    "difficulty": "متوسط",
    "baseServings": 4,
    "servingWeightGrams": 380,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 186,
      "protein": 12.8,
      "carbs": 22.4,
      "fat": 5.1,
      "fiber": 1.9
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Basmati Rice",
        "amount": "3 پیمانه",
        "amountEn": "3 cups"
      },
      {
        "name": "مرغ",
        "nameEn": "Chicken Legs/Breasts",
        "amount": "4 تکه",
        "amountEn": "4 pieces"
      },
      {
        "name": "زرشک",
        "nameEn": "Dried Barberries",
        "amount": "0.5 پیمانه",
        "amountEn": "0.5 cup"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "30 گرم",
        "amountEn": "30g"
      }
    ],
    "steps": [
      "تکه‌های مرغ را در روغن با زردچوبه سرخ کنید تا دو طرف آن طلایی شود.",
      "پیاز، هویج و فلفل دلمه‌ای خردشده را تفت داده، رب را سرخ کنید و همراه با ۲ لیوان آب و زعفران روی مرغ بریزید و ۴۵ دقیقه بپزید.",
      "برنج خیس‌خورده را آبکش کرده و با ته‌دیگ نان یا سیب‌زمینی دم بگذارید.",
      "زرشک شسته‌شده را فقط ۱ دقیقه در کره و ۱ قاشق شکر و زعفران تفت دهید تا نسوزد و پف کند.",
      "برنج را در دیس بکشید، با برنج زعفرانی و زرشک تزیین کنید و کنار مرغ سس‌دار سرو نمایید."
    ],
    "stepsEn": [
      "Sear chicken pieces in oil with turmeric until golden brown on both sides.",
      "Sauté onion, carrot, and bell pepper, bloom tomato paste, add 2 cups water and saffron, and braise chicken for 45 minutes.",
      "Parboil soaked rice, drain, and steam over crispy bread or potato tahdig.",
      "Sauté rinsed barberries gently in butter with a pinch of sugar and saffron for just 60 seconds.",
      "Mound fluffy rice on a platter, garnish with saffron rice and ruby barberries, and serve with braised chicken."
    ],
    "chefNote": "زرشک بسیار سریع می‌سوزد؛ همیشه روی شعله خیلی کم و زیر ۱ دقیقه تفت دهید.",
    "chefNoteEn": "Barberries scorch quickly — sauté on very low heat for under 60 seconds.",
    "economicTip": "ران مرغ برای زرشک‌پلو بسیار آبدارتر و اقتصادی‌تر از سینه مرغ است.",
    "economicTipEn": "Chicken leg quarters stay juicier and cost less than breasts.",
    "substitutes": [
      "اگر زرشک ندارید، کمی کشمش تفت‌داده یا فقط برنج زعفرانی کنار مرغ عالی است."
    ],
    "substitutesEn": [
      "If barberries are unavailable, use golden raisins or plain saffron rice."
    ],
    "visualPalette": [
      "#F59E0B",
      "#991B1B",
      "#FEF9C3"
    ],
    "dishStyle": "rice",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 12,
    "name": "باقالی‌پلو با مرغ یا گوشت",
    "nameEn": "Baghali Polo (Dill & Fava Bean Rice)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "باقلا",
      "سبزی",
      "مرغ"
    ],
    "optionalIngredients": [
      "کره",
      "روغن",
      "پیاز",
      "سیر"
    ],
    "timeMinutes": 80,
    "prepMinutes": 20,
    "cookMinutes": 60,
    "budgetLevel": "متوسط",
    "difficulty": "متوسط",
    "baseServings": 4,
    "servingWeightGrams": 370,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 178,
      "protein": 12.1,
      "carbs": 21.8,
      "fat": 4.8,
      "fiber": 3.2
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Basmati Rice",
        "amount": "3 پیمانه",
        "amountEn": "3 cups"
      },
      {
        "name": "باقلا سبز",
        "nameEn": "Fava Beans",
        "amount": "1.5 پیمانه",
        "amountEn": "1.5 cups"
      },
      {
        "name": "سبزی شوید",
        "nameEn": "Fresh/Dried Dill",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      },
      {
        "name": "مرغ",
        "nameEn": "Chicken",
        "amount": "4 تکه",
        "amountEn": "4 pieces"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "30 گرم",
        "amountEn": "30g"
      }
    ],
    "steps": [
      "مرغ را با پیاز، سیر، زردچوبه و کمی دارچین و آب بپزید تا کاملاً نرم و خوش‌عطر شود.",
      "باقلا را ۵ دقیقه در آب جوش نیم‌پز کنید تا پوست دومش راحت جدا شود.",
      "برنج را در آب جوش بریزید و ۲ دقیقه قبل از آبکش کردن، باقلا را به آن اضافه کنید.",
      "برنج و باقلا را آبکش کرده و در قابلمه لایه‌لایه با شوید خردشده و کمی کره دم بگذارید."
    ],
    "stepsEn": [
      "Braise chicken with onion, garlic, turmeric, and a hint of cinnamon until tender.",
      "Blanch fava beans for 5 minutes and slip off any tough outer skins.",
      "Parboil rice, adding the fava beans in the final 2 minutes before draining.",
      "Layer rice, fava beans, and abundant dill in a pot with butter and steam 35 minutes."
    ],
    "chefNote": "پاشیدن کمی پودر دارچین لابه‌لای باقالی‌پلو عطر آن را مثل رستوران‌های سنتی می‌کند.",
    "chefNoteEn": "A light dusting of cinnamon between layers gives authentic restaurant aroma.",
    "economicTip": "باقالی‌پلو با نیمرو یا ماست چکیده بدون گوشت هم یک وعده کامل و اقتصادی است.",
    "economicTipEn": "Serve Baghali Polo with fried eggs and thick yogurt for a delicious budget meal.",
    "substitutes": [
      "به جای مرغ می‌توانید از ماهیچه، تن ماهی یا تخم‌مرغ نیمرو کنار پلو استفاده کنید."
    ],
    "substitutesEn": [
      "Pair with braised lamb, seared fish, or fried eggs instead of chicken."
    ],
    "visualPalette": [
      "#15803D",
      "#86EFAC",
      "#FDE047"
    ],
    "dishStyle": "rice",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 13,
    "name": "ته‌چین مرغ زعفرانی",
    "nameEn": "Tahchin-e Morgh (Crispy Saffron Rice Cake)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "مرغ",
      "ماست",
      "تخم‌مرغ"
    ],
    "optionalIngredients": [
      "روغن",
      "کره",
      "زرشک"
    ],
    "timeMinutes": 85,
    "prepMinutes": 25,
    "cookMinutes": 60,
    "budgetLevel": "متوسط",
    "difficulty": "متوسط",
    "baseServings": 4,
    "servingWeightGrams": 340,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 205,
      "protein": 13.2,
      "carbs": 23.1,
      "fat": 6.7,
      "fiber": 1.1
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2.5 پیمانه",
        "amountEn": "2.5 cups"
      },
      {
        "name": "مرغ پخته ریش‌ریش",
        "nameEn": "Shredded Chicken",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "ماست چکیده",
        "nameEn": "Thick Yogurt",
        "amount": "0.75 پیمانه",
        "amountEn": "0.75 cup"
      },
      {
        "name": "تخم‌مرغ (زرده)",
        "nameEn": "Egg Yolks",
        "amount": "2 عدد",
        "amountEn": "2 yolks"
      },
      {
        "name": "روغن و کره",
        "nameEn": "Oil & Butter",
        "amount": "4 قاشق غذاخوری",
        "amountEn": "4 tbsp"
      }
    ],
    "steps": [
      "مرغ را با پیاز، نمک و زعفران بپزید و ریش‌ریش کنید، سپس با کمی کره و زرشک تفت دهید.",
      "برنج را کمی زنده‌تر از معمول آبکش کنید تا در ته‌چین شفته نشود.",
      "ماست چکیده، زرده تخم‌مرغ، زعفران غلیظ دم‌کرده، ۳ قاشق روغن و نمک را خوب هم بزنید و با برنج مخلوط کنید.",
      "کف قابلمه نچسب را چرب کنید، نیمی از برنج را فشرده بریزید، مرغ را وسط بچینید و بقیه برنج را روی آن فشرده کنید.",
      "۴۵ تا ۵۵ دقیقه روی حرارت ملایم بپزید تا ته‌چین طلایی و قالبی شود، سپس در دیس برگردانید."
    ],
    "stepsEn": [
      "Poach chicken with onion and saffron, shred it, and toss briefly with butter and barberries.",
      "Parboil rice slightly firmer than usual and drain well.",
      "Whisk thick yogurt, egg yolks, rich brewed saffron, oil, and salt; fold thoroughly into the rice.",
      "Grease a non-stick pot, press half the rice firmly at the bottom, add chicken filling, and press remaining rice on top.",
      "Bake covered on low heat for 45–55 minutes until a golden crispy crust forms, then invert onto a platter."
    ],
    "chefNote": "استفاده از زرده تخم‌مرغ (بدون سفیده) مانع بوی زهم تخم‌مرغ در ته‌چین می‌شود.",
    "chefNoteEn": "Using only egg yolks (not whites) keeps Tahchin rich and aromatic without eggy odor.",
    "economicTip": "ته‌چین بهترین راه استفاده از مرغ باقیمانده از وعده قبل است.",
    "economicTipEn": "Tahchin is the ultimate way to transform leftover cooked chicken into a feast.",
    "substitutes": [
      "در نبود مرغ، با بادمجان سرخ‌شده یا اسفناج و قارچ ته‌چین گیاهی بی‌نظیری می‌شود."
    ],
    "substitutesEn": [
      "Make a vegetarian Tahchin with fried eggplant or sautéed spinach and mushrooms."
    ],
    "visualPalette": [
      "#D97706",
      "#FBBF24",
      "#991B1B"
    ],
    "dishStyle": "rice",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 14,
    "name": "استانبولی پلو (دمی سیب‌زمینی)",
    "nameEn": "Estamboli Polo (Tomato Potato Rice)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "سیب‌زمینی",
      "رب",
      "پیاز"
    ],
    "optionalIngredients": [
      "گوجه",
      "روغن",
      "گوشت چرخ‌کرده",
      "ماست"
    ],
    "timeMinutes": 55,
    "prepMinutes": 15,
    "cookMinutes": 40,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 350,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 158,
      "protein": 4.2,
      "carbs": 26.8,
      "fat": 3.8,
      "fiber": 2.3
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2 پیمانه",
        "amountEn": "2 cups"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "2 عدد متوسط",
        "amountEn": "2 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomatoes",
        "amount": "2 عدد رنده‌شده",
        "amountEn": "2 grated"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "پیاز نگینی را در روغن تفت دهید تا طلایی شود و کمی زردچوبه و فلفل بزنید.",
      "رب گوجه‌فرنگی و گوجه رنده‌شده را اضافه کرده ۳ دقیقه سرخ کنید تا خوش‌رنگ شود.",
      "سیب‌زمینی نگینی و برنج شسته‌شده را همراه با آب به اندازه یک بند انگشت روی برنج و نمک اضافه کنید.",
      "وقتی آب کشیده شد، حرارت را کم کرده و دم‌کنی بگذارید تا ۳۰ دقیقه دم بکشد."
    ],
    "stepsEn": [
      "Sauté diced onion in oil until golden with turmeric and black pepper.",
      "Add tomato paste and grated tomatoes; sauté 3 minutes until rich and fragrant.",
      "Stir in diced potatoes, rinsed rice, salt, and water (about 2 cm above rice level).",
      "Once water absorbs, cover with a lid cloth and steam on low heat for 30 minutes."
    ],
    "chefNote": "اضافه کردن نصف قاشق چای‌خوری پودر دارچین و کمی کره هنگام دم کشیدن طعم استانبولی را فوق‌العاده می‌کند.",
    "chefNoteEn": "A pinch of cinnamon and a pat of butter right before steaming makes it irresistible.",
    "economicTip": "استانبولی بدون گوشت با سالاد شیرازی یا ماست چکیده یک غذای کامل و فوق‌العاده ارزان است.",
    "economicTipEn": "Meatless Estamboli paired with yogurt is a hearty, ultra-affordable comfort meal.",
    "substitutes": [
      "در صورت تمایل می‌توانید ۱۰۰ گرم گوشت چرخ‌کرده یا سویا با پیاز تفت دهید."
    ],
    "substitutesEn": [
      "Brown 100g ground beef or soy crumbles with the onion if you want extra protein."
    ],
    "visualPalette": [
      "#DC2626",
      "#F59E0B",
      "#FDE68A"
    ],
    "dishStyle": "rice",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 15,
    "name": "عدس‌پلو مجلسی",
    "nameEn": "Adas Polo (Spiced Lentil Rice)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "عدس",
      "پیاز"
    ],
    "optionalIngredients": [
      "گوشت چرخ‌کرده",
      "روغن",
      "کره",
      "ماست"
    ],
    "timeMinutes": 60,
    "prepMinutes": 15,
    "cookMinutes": 45,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 350,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 164,
      "protein": 6.8,
      "carbs": 26.2,
      "fat": 3.6,
      "fiber": 3.9
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2 پیمانه",
        "amountEn": "2 cups"
      },
      {
        "name": "عدس",
        "nameEn": "Green/Brown Lentils",
        "amount": "0.75 پیمانه",
        "amountEn": "0.75 cup"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "روغن و کره",
        "nameEn": "Oil & Butter",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "عدس را بشویید و با ۲ لیوان آب و کمی نمک ۲۰ دقیقه بپزید تا نرم شود اما له نگردد، سپس آبکش کنید.",
      "پیاز خلالی را در روغن سرخ کنید تا پیازداغ طلایی و ترد بگیرید و کمی دارچین و زیره به آن بزنید.",
      "برنج را به روش کته یا آبکش آماده کرده و لابه‌لای آن عدس پخته بریزید و ۳۰ دقیقه دم بگذارید.",
      "هنگام سرو روی پلو را با پیازداغ، کره آب‌شده و در صورت تمایل کشمش یا خرمای تفت‌داده تزیین کنید."
    ],
    "stepsEn": [
      "Simmer rinsed lentils in 2 cups salted water for 20 minutes until tender yet firm; drain.",
      "Fry sliced onions until crispy and golden, seasoning with cinnamon and cumin.",
      "Layer parboiled rice with cooked lentils in a pot and steam for 30 minutes.",
      "Top with crispy onions, melted butter, and optional sautéed raisins or dates."
    ],
    "chefNote": "عدس را هیچ‌وقت همزمان با برنج نجوشانید تا رنگ برنج تیره نشود و عدس‌ها سالم بمانند.",
    "chefNoteEn": "Cook lentils separately so the rice stays bright and the lentils do not burst.",
    "economicTip": "عدس‌پلو با ماست و پیازداغ یکی از مقوی‌ترین و ارزان‌ترین غذاهای سنتی ایرانی است.",
    "economicTipEn": "Adas Polo with yogurt delivers complete plant protein at a tiny cost.",
    "substitutes": [
      "می‌توانید گوشت چرخ‌کرده تفت‌داده یا یک نیمرو کنار آن سرو کنید."
    ],
    "substitutesEn": [
      "Add spiced ground beef or a fried egg on top for extra protein."
    ],
    "visualPalette": [
      "#78350F",
      "#D97706",
      "#FEF3C7"
    ],
    "dishStyle": "rice",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 16,
    "name": "لوبیاپلو شیرازی و تهرانی",
    "nameEn": "Loobia Polo (Green Bean & Tomato Rice)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "لوبیا",
      "رب",
      "پیاز"
    ],
    "optionalIngredients": [
      "گوشت چرخ‌کرده",
      "مرغ",
      "روغن",
      "ماست"
    ],
    "timeMinutes": 75,
    "prepMinutes": 20,
    "cookMinutes": 55,
    "budgetLevel": "متوسط",
    "difficulty": "متوسط",
    "baseServings": 4,
    "servingWeightGrams": 360,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 172,
      "protein": 8.9,
      "carbs": 22.5,
      "fat": 5.1,
      "fiber": 2.8
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "3 پیمانه",
        "amountEn": "3 cups"
      },
      {
        "name": "لوبیا سبز یا چیتی",
        "nameEn": "Green/Pinto Beans",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "گوشت چرخ‌کرده",
        "nameEn": "Ground Beef",
        "amount": "200 گرم",
        "amountEn": "200g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "2.5 قاشق غذاخوری",
        "amountEn": "2.5 tbsp"
      }
    ],
    "steps": [
      "پیاز نگینی را تفت دهید و گوشت چرخ‌کرده را با زردچوبه، فلفل سیاه و ادویه پلویی (دارچین و زیره) سرخ کنید.",
      "لوبیا خردشده را اضافه کرده ۵ دقیقه تفت دهید، سپس رب را سرخ کنید و نصف لیوان آب بریزید تا ۱۵ دقیقه بپزد و سس غلیظ شود.",
      "برنج را آبکش کرده و کف قابلمه ته‌دیگ سیب‌زمینی یا نان بگذارید.",
      "برنج و مایه لوبیا را لایه‌لایه در قابلمه ریخته و ۳۵ دقیقه روی حرارت ملایم دم بگذارید."
    ],
    "stepsEn": [
      "Sauté diced onion, brown ground beef with turmeric, pepper, and warm advieh (cinnamon & cumin).",
      "Add chopped green beans, sauté 5 minutes, bloom tomato paste, add 1/2 cup water, and simmer 15 minutes.",
      "Parboil and drain rice; line pot bottom with potato or bread tahdig.",
      "Layer rice and bean-meat sauce alternately and steam covered for 35 minutes."
    ],
    "chefNote": "عطر اصلی لوبیاپلو به دارچین و کمی پودر گل سرخ در مایه گوشتی است.",
    "chefNoteEn": "A pinch of cinnamon and rose petal powder gives Loobia Polo its unmistakable Persian perfume.",
    "economicTip": "جایگزینی گوشت با سویا یا قارچ خردشده هزینه این غذا را به نصف می‌رساند.",
    "economicTipEn": "Swapping beef for diced mushrooms or soy cuts the cost in half.",
    "substitutes": [
      "در نبود گوشت، از مرغ نگینی یا قارچ و سویا استفاده کنید."
    ],
    "substitutesEn": [
      "Use diced chicken or mushrooms instead of ground beef."
    ],
    "visualPalette": [
      "#B91C1C",
      "#15803D",
      "#F59E0B"
    ],
    "dishStyle": "rice",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 17,
    "name": "رشته‌پلو سنتی با پیازداغ",
    "nameEn": "Reshteh Polo (Toasted Noodle Rice)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "رشته",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "کره",
      "مرغ",
      "ماست"
    ],
    "timeMinutes": 60,
    "prepMinutes": 15,
    "cookMinutes": 45,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 350,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 176,
      "protein": 4.9,
      "carbs": 29.8,
      "fat": 4.1,
      "fiber": 1.8
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2 پیمانه",
        "amountEn": "2 cups"
      },
      {
        "name": "رشته پلویی",
        "nameEn": "Persian Roasted Noodles",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "روغن و کره",
        "nameEn": "Oil & Butter",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "برنج خیس‌خورده را در آب در حال جوش بریزید.",
      "۲ دقیقه قبل از زمان آبکش کردن برنج، رشته پلویی خردشده را داخل قابلمه بریزید و هم بزنید.",
      "مخلوط برنج و رشته را آبکش کرده و با روغن و کمی کره به مدت ۳۰ دقیقه دم بگذارید.",
      "پیازداغ فراوان و در صورت تمایل کشمش و خرما تفت دهید و روی پلو بریزید."
    ],
    "stepsEn": [
      "Boil soaked rice in salted water until nearly ready to drain.",
      "Add broken roasted Reshteh noodles 2 minutes before draining and stir gently.",
      "Drain together, return to an oiled pot with butter, and steam for 30 minutes.",
      "Serve topped with crispy fried onions and optional sautéed raisins or dates."
    ],
    "chefNote": "رشته پلویی خودش نمک دارد، بنابراین نمک آب برنج را کمی کمتر از معمول بریزید.",
    "chefNoteEn": "Persian roasted noodles are already salted, so use slightly less salt in the rice water.",
    "economicTip": "رشته حجم پلو را بیشتر می‌کند و یک وعده سیرکننده با کمترین هزینه می‌سازد.",
    "economicTipEn": "Noodles stretch the rice yield generously at very low cost.",
    "substitutes": [
      "کنار رشته‌پلو می‌توانید مرغ پخته یا یک کاسه ماست چکیده سرو کنید."
    ],
    "substitutesEn": [
      "Pair with braised chicken or thick yogurt on the side."
    ],
    "visualPalette": [
      "#B45309",
      "#FDE047",
      "#78350F"
    ],
    "dishStyle": "rice",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 18,
    "name": "دمپختک شیرازی و تهرانی",
    "nameEn": "Dampokhtak (Turmeric Rice & Onion)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "تخم‌مرغ",
      "کره",
      "ماست",
      "گوجه"
    ],
    "timeMinutes": 40,
    "prepMinutes": 10,
    "cookMinutes": 30,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 330,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 165,
      "protein": 4.4,
      "carbs": 27.5,
      "fat": 4.2,
      "fiber": 1.6
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2 پیمانه",
        "amountEn": "2 cups"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs (optional)",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      }
    ],
    "steps": [
      "پیاز را نگینی خرد کرده و در روغن با ۱ قاشق چای‌خوری زردچوبه سرخ کنید تا طلایی و معطر شود.",
      "برنج شسته‌شده، نمک و ۲.۵ پیمانه آب را روی پیازداغ بریزید و روی حرارت متوسط بگذارید تا آب کشیده شود.",
      "شعله را کم کنید و ۲۵ دقیقه با دم‌کنی بپزید.",
      "هنگام سرو روی آن نیمرو بگذارید و با ماست یا ترشی نوش جان کنید."
    ],
    "stepsEn": [
      "Fry diced onion in oil with 1 tsp turmeric until deeply golden and fragrant.",
      "Add rinsed rice, salt, and 2.5 cups water; cook uncovered until surface water evaporates.",
      "Lower heat, cover with a lid cloth, and steam for 25 minutes.",
      "Serve warm topped with a sunny-side-up egg and yogurt or pickles."
    ],
    "chefNote": "اگر لپه باقلا زرد دارید، نیم‌ساعت قبل بپزید و با برنج مخلوط کنید تا دمپختک اصیل‌تر شود.",
    "chefNoteEn": "Add pre-cooked yellow split fava beans for the classic traditional Tehran style.",
    "economicTip": "با تنها ۳ ماده همیشگی خانه در ۳۰ دقیقه یک غذای گرم و سیرکننده دارید.",
    "economicTipEn": "Ready in 30 minutes using just 3 basic pantry staples.",
    "substitutes": [
      "در نبود تخم‌مرغ، با کره و ماست یا سالاد شیرازی سرو کنید."
    ],
    "substitutesEn": [
      "Serve simply with butter and yogurt or Shirazi salad if you have no eggs."
    ],
    "visualPalette": [
      "#EAB308",
      "#CA8A04",
      "#FEF08A"
    ],
    "dishStyle": "rice",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 19,
    "name": "دمی گوجه‌فرنگی",
    "nameEn": "Dami Gojeh (One-Pot Tomato Rice)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "گوجه",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "سیب‌زمینی",
      "رب",
      "ماست",
      "کره"
    ],
    "timeMinutes": 45,
    "prepMinutes": 10,
    "cookMinutes": 35,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 340,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 152,
      "protein": 3.8,
      "carbs": 26.4,
      "fat": 3.5,
      "fiber": 2.1
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2 پیمانه",
        "amountEn": "2 cups"
      },
      {
        "name": "گوجه",
        "nameEn": "Ripe Tomatoes",
        "amount": "4 عدد",
        "amountEn": "4 ripe"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potato",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "پیاز نگینی را در روغن تفت دهید تا طلایی شود، سپس زردچوبه و فلفل بزنید.",
      "گوجه‌های رنده‌شده را اضافه کرده ۵ دقیقه بجوشانید تا بوی خامی گوجه برود.",
      "سیب‌زمینی نگینی و برنج شسته‌شده را اضافه کرده و آب را به اندازه یک بند انگشت بالاتر از برنج تنظیم کنید.",
      "پس از کشیده شدن آب، ۲۵ دقیقه روی شعله ملایم دم بگذارید."
    ],
    "stepsEn": [
      "Sauté diced onion in oil until golden with turmeric and pepper.",
      "Add grated ripe tomatoes and simmer 5 minutes to cook off raw acidity.",
      "Stir in diced potato, rinsed rice, salt, and water just covering the rice.",
      "Once absorbed, cover and steam gently for 25 minutes."
    ],
    "chefNote": "هرچه گوجه رسیده‌تر و قرمزتر باشد، دمی گوجه بدون نیاز به رب خوش‌رنگ‌تر می‌شود.",
    "chefNoteEn": "Riper tomatoes yield a vibrant red rice without needing any tomato paste.",
    "economicTip": "یک غذای تک‌قابلمه‌ای بدون ظرف اضافه و فوق‌العاده به‌صرفه.",
    "economicTipEn": "A single-pot comfort meal with minimal cleanup and tiny cost.",
    "substitutes": [
      "اگر گوجه کم بود، ۱ قاشق رب گوجه‌فرنگی اضافه کنید."
    ],
    "substitutesEn": [
      "Add 1 tbsp tomato paste if your tomatoes are pale or scarce."
    ],
    "visualPalette": [
      "#EF4444",
      "#F97316",
      "#FEF3C7"
    ],
    "dishStyle": "rice",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 20,
    "name": "کلم‌پلو شیرازی",
    "nameEn": "Kalam Polo Shirazi (Cabbage & Herb Rice)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "کلم",
      "برنج",
      "سبزی",
      "پیاز"
    ],
    "optionalIngredients": [
      "گوشت چرخ‌کرده",
      "روغن",
      "رب"
    ],
    "timeMinutes": 70,
    "prepMinutes": 20,
    "cookMinutes": 50,
    "budgetLevel": "اقتصادی",
    "difficulty": "متوسط",
    "baseServings": 4,
    "servingWeightGrams": 350,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 166,
      "protein": 7.2,
      "carbs": 23.4,
      "fat": 4.9,
      "fiber": 3.6
    },
    "ingredients": [
      {
        "name": "کلم برگ یا قمری",
        "nameEn": "Cabbage",
        "amount": "300 گرم رشته‌ای",
        "amountEn": "300g shredded"
      },
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2.5 پیمانه",
        "amountEn": "2.5 cups"
      },
      {
        "name": "سبزی معطر (ترخون، ریحان، شوید)",
        "nameEn": "Aromatic Herbs",
        "amount": "1.5 پیمانه",
        "amountEn": "1.5 cups"
      },
      {
        "name": "گوشت چرخ‌کرده",
        "nameEn": "Ground Beef (optional)",
        "amount": "200 گرم",
        "amountEn": "200g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      }
    ],
    "steps": [
      "کلم‌ها را باریک خلالی کرده و با پیاز و زردچوبه و کمی آبلیمو تفت دهید تا نرم و کمی طلایی شوند.",
      "اگر گوشت چرخ‌کرده دارید با پیاز رنده‌شده قلقلی ریز درست کرده و در تابه سرخ کنید.",
      "برنج را آبکش کنید و در قابلمه لایه‌لایه برنج، کلم تفت‌داده، سبزی معطر خردشده و قلقلی‌ها را بچینید.",
      "۳۵ دقیقه روی حرارت ملایم دم بگذارید و با سالاد شیرازی سرو کنید."
    ],
    "stepsEn": [
      "Shred cabbage thinly and sauté with onion, turmeric, and a splash of lemon juice until tender.",
      "If using ground beef, roll tiny spiced meatballs and pan-sear until browned.",
      "Parboil and drain rice, then layer rice, sautéed cabbage, fresh herbs (dill, tarragon, basil), and meatballs.",
      "Steam covered on low heat for 35 minutes and serve with Shirazi salad."
    ],
    "chefNote": "عطر ترخون و ریحان خشک یا تازه، هویت اصلی کلم‌پلو شیرازی است.",
    "chefNoteEn": "Tarragon and basil give Shirazi Kalam Polo its signature aromatic profile.",
    "economicTip": "بدون گوشت هم به عنوان کلم‌پلو گیاهی بسیار خوش‌طعم و ارزان است.",
    "economicTipEn": "Delicious and super economical even without the meatballs.",
    "substitutes": [
      "در نبود گوشت، بدون قلقلی و کنار ماست و خیار سرو کنید."
    ],
    "substitutesEn": [
      "Skip the meatballs and pair with cucumber yogurt (Mast-o-Khiar)."
    ],
    "visualPalette": [
      "#15803D",
      "#A3E635",
      "#9A3412"
    ],
    "dishStyle": "rice",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": false
  },
  {
    "id": 21,
    "name": "ماش‌پلو مقوی",
    "nameEn": "Mash Polo (Mung Bean Spiced Rice)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "ماش",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "کره",
      "گوشت چرخ‌کرده",
      "ماست"
    ],
    "timeMinutes": 60,
    "prepMinutes": 15,
    "cookMinutes": 45,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 340,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 162,
      "protein": 6.9,
      "carbs": 26.8,
      "fat": 3.2,
      "fiber": 4.2
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2 پیمانه",
        "amountEn": "2 cups"
      },
      {
        "name": "ماش",
        "nameEn": "Mung Beans",
        "amount": "0.75 پیمانه",
        "amountEn": "0.75 cup"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "ماش را ۲ ساعت خیس کرده و ۲۰ دقیقه با آب و نمک بپزید تا نرم شود اما پوستش جدا نشود.",
      "پیاز خلالی را در روغن با زردچوبه و زیره سرخ کنید.",
      "برنج و ماش پخته را به روش کته یا آبکش مخلوط کرده و ۳۰ دقیقه دم بگذارید.",
      "با پیازداغ، کره و ماست یا ترشی سرو کنید."
    ],
    "stepsEn": [
      "Soak mung beans for 2 hours and boil 20 minutes until tender without splitting.",
      "Fry sliced onion in oil with turmeric and cumin until golden.",
      "Combine parboiled rice and cooked mung beans; steam covered for 30 minutes.",
      "Serve topped with crispy onions, butter, and plain yogurt."
    ],
    "chefNote": "ماش بسیار زودپخت‌تر و سبک‌تر از سایر حبوبات است و نفخ بسیار کمی دارد.",
    "chefNoteEn": "Mung beans cook quickly and are one of the gentlest legumes on digestion.",
    "economicTip": "یک وعده گیاهی کامل و سرشار از پروتئین با کمترین هزینه.",
    "economicTipEn": "Complete plant-based protein meal for pennies per serving.",
    "substitutes": [
      "می‌توانید کنار آن نیمرو یا مرغ ریش‌ریش سرو کنید."
    ],
    "substitutesEn": [
      "Top with a fried egg or shredded chicken for extra protein."
    ],
    "visualPalette": [
      "#4D7C0F",
      "#A16207",
      "#FEF9C3"
    ],
    "dishStyle": "rice",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 22,
    "name": "سبزی‌پلو با ماهی سرخ‌شده",
    "nameEn": "Sabzi Polo ba Mahi (Herb Rice & Crispy Fish)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "ماهی",
      "سبزی",
      "سیر",
      "روغن"
    ],
    "optionalIngredients": [
      "کره",
      "پیاز"
    ],
    "timeMinutes": 65,
    "prepMinutes": 20,
    "cookMinutes": 45,
    "budgetLevel": "آزاد",
    "difficulty": "متوسط",
    "baseServings": 3,
    "servingWeightGrams": 380,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 192,
      "protein": 14.5,
      "carbs": 20.1,
      "fat": 6.2,
      "fiber": 2.2
    },
    "ingredients": [
      {
        "name": "ماهی فیله یا قزل‌آلا",
        "nameEn": "Fish Fillets / Trout",
        "amount": "400 گرم",
        "amountEn": "400g"
      },
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2.5 پیمانه",
        "amountEn": "2.5 cups"
      },
      {
        "name": "سبزی پلویی",
        "nameEn": "Sabzi Polo Herbs",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "3 حبه",
        "amountEn": "3 cloves"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "4 قاشق غذاخوری",
        "amountEn": "4 tbsp"
      }
    ],
    "steps": [
      "ماهی را با آبلیمو، سیر رنده‌شده، نمک، فلفل سیاه و زردچوبه ۲۰ دقیقه مزه‌دار کنید.",
      "برنج را در آب جوش بپزید و ۲ دقیقه آخر سبزی پلویی (شوید، گشنیز، جعفری، تره) را اضافه و آبکش کنید.",
      "برنج و سبزی را با سیر تازه خردشده و کره ۳۵ دقیقه دم بگذارید.",
      "ماهی را در آرد سبک بزنید و در روغن داغ هر طرف ۴ تا ۵ دقیقه سرخ کنید تا طلایی و ترد شود."
    ],
    "stepsEn": [
      "Marinate fish with lemon juice, grated garlic, salt, pepper, and turmeric for 20 minutes.",
      "Parboil rice, stir in chopped herbs (dill, cilantro, parsley, chives) 2 minutes before draining.",
      "Steam herb rice with minced garlic and butter for 35 minutes.",
      "Dust fish lightly in flour and pan-fry 4–5 minutes per side until crisp and golden."
    ],
    "chefNote": "برای اینکه پوست ماهی به تابه نچسبد، ماهی را قبل از سرخ کردن کاملاً با دستمال خشک کنید.",
    "chefNoteEn": "Pat fish completely dry before frying so the skin crisps up without sticking.",
    "economicTip": "ماهی قزل‌آلای پرورشی تازه معمولاً اقتصادی‌ترین و خوش‌طعم‌ترین انتخاب است.",
    "economicTipEn": "Farmed rainbow trout is typically the best value and most flavorful option.",
    "substitutes": [
      "اگر ماهی تازه ندارید، با تن ماهی هم سبزی‌پلو فوق‌العاده می‌شود."
    ],
    "substitutesEn": [
      "Works wonderfully with canned tuna if fresh fish is unavailable."
    ],
    "visualPalette": [
      "#15803D",
      "#D97706",
      "#FEF08A"
    ],
    "dishStyle": "rice",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 23,
    "name": "تن ماهی با شویدپلو",
    "nameEn": "Canned Tuna with Dill Rice",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "تن ماهی",
      "برنج"
    ],
    "optionalIngredients": [
      "سبزی",
      "کره",
      "پیاز",
      "گوجه"
    ],
    "timeMinutes": 35,
    "prepMinutes": 5,
    "cookMinutes": 30,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 340,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 184,
      "protein": 13.8,
      "carbs": 22.1,
      "fat": 4.6,
      "fiber": 1.4
    },
    "ingredients": [
      {
        "name": "تن ماهی",
        "nameEn": "Canned Tuna",
        "amount": "1 قوطی (180 گرم)",
        "amountEn": "1 can (180g)"
      },
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2 پیمانه",
        "amountEn": "2 cups"
      },
      {
        "name": "سبزی شوید",
        "nameEn": "Dill (optional)",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "15 گرم",
        "amountEn": "15g"
      }
    ],
    "steps": [
      "قوطی تن ماهی را حتماً ۲۰ دقیقه در آب در حال جوش بجوشانید (نکته ایمنی ضروری).",
      "برنج را با آب، نمک، کمی روغن و شوید خردشده به روش کته بپزید و ۲۰ دقیقه دم بگذارید.",
      "در قوطی را با احتیاط باز کنید، روغن اضافه را بگیرید و کنار برنج داغ با آبلیمو و فلفل سیاه سرو کنید."
    ],
    "stepsEn": [
      "Simmer the unopened tuna can in boiling water for 20 minutes (traditional safety step).",
      "Cook rice with water, salt, a drizzle of oil, and dill using the absorption (kateh) method.",
      "Open carefully, drain excess oil, and serve alongside steaming dill rice with fresh lemon."
    ],
    "chefNote": "چند قطره آب نارنج یا لیمو تازه روی تن ماهی طعم آن را کاملاً متحول می‌کند.",
    "chefNoteEn": "A squeeze of fresh bitter orange or lemon brightens canned tuna immediately.",
    "economicTip": "سریع‌ترین پلوی پروتئینی برای روزهای پرمشغله و دانشجویی.",
    "economicTipEn": "The fastest high-protein rice meal for busy weeknights and students.",
    "substitutes": [
      "اگر شوید ندارید، با برنج سفید کته و کمی کره عالی است."
    ],
    "substitutesEn": [
      "Skip dill and serve over plain buttery kateh rice."
    ],
    "visualPalette": [
      "#0D9488",
      "#D97706",
      "#FEF3C7"
    ],
    "dishStyle": "rice",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 24,
    "name": "برنج و تخم‌مرغ (پلو نیمرو فوری)",
    "nameEn": "Kateh Rice with Fried Eggs",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "تخم‌مرغ",
      "روغن"
    ],
    "optionalIngredients": [
      "کره",
      "گوجه",
      "ماست"
    ],
    "timeMinutes": 30,
    "prepMinutes": 5,
    "cookMinutes": 25,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 1,
    "servingWeightGrams": 310,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 175,
      "protein": 7.6,
      "carbs": 23.4,
      "fat": 5.6,
      "fiber": 0.9
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "15 گرم",
        "amountEn": "15g"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "1 قاشق غذاخوری",
        "amountEn": "1 tbsp"
      }
    ],
    "steps": [
      "برنج شسته‌شده را با ۱.۵ پیمانه آب، نمک و کمی روغن روی حرارت بگذارید تا آبش کشیده شود، سپس ۱۵ دقیقه دم بگذارید.",
      "در تابه جداگانه کره را آب کنید و تخم‌مرغ‌ها را نیمرو کنید (زرده کمی عسلی خوشمزه‌تر است).",
      "پلو را در بشقاب بکشید، نیمرو را رویش بگذارید و با نمک، فلفل سیاه و گوجه یا ماست سرو کنید."
    ],
    "stepsEn": [
      "Cook rinsed rice with 1.5 cups salted water and a splash of oil until absorbed, then steam 15 minutes.",
      "Melt butter in a skillet and fry eggs sunny-side-up with slightly runny yolks.",
      "Serve eggs directly over steaming rice with cracked black pepper and sliced tomatoes."
    ],
    "chefNote": "اگر برنج مانده از وعده قبل دارید، این غذا در ۵ دقیقه آماده می‌شود.",
    "chefNoteEn": "Using leftover rice turns this into a 5-minute comfort meal.",
    "economicTip": "ارزان‌ترین و محبوب‌ترین شام سریع دانشجویی.",
    "economicTipEn": "The ultimate budget student dinner in under 25 minutes.",
    "substitutes": [
      "می‌توانید به جای کره فقط از روغن مایع و کمی زردچوبه استفاده کنید."
    ],
    "substitutesEn": [
      "Use regular oil and a pinch of turmeric if out of butter."
    ],
    "visualPalette": [
      "#F59E0B",
      "#FEF08A",
      "#DC2626"
    ],
    "dishStyle": "rice",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 25,
    "name": "پلو با مرغ ریش‌ریش و پیازداغ",
    "nameEn": "Shredded Chicken & Crispy Onion Rice",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "مرغ",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "کره",
      "رب",
      "هویج"
    ],
    "timeMinutes": 45,
    "prepMinutes": 10,
    "cookMinutes": 35,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 350,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 179,
      "protein": 12.4,
      "carbs": 22.8,
      "fat": 4.3,
      "fiber": 1.5
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2 پیمانه",
        "amountEn": "2 cups"
      },
      {
        "name": "مرغ پخته ریش‌ریش",
        "nameEn": "Shredded Chicken",
        "amount": "180 گرم",
        "amountEn": "180g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "20 گرم",
        "amountEn": "20g"
      }
    ],
    "steps": [
      "پیاز خلالی را با روغن و کره و زردچوبه سرخ کنید تا طلایی شود.",
      "مرغ ریش‌ریش‌شده را با کمی زعفران یا پودر دارچین و فلفل سیاه ۳ دقیقه با پیازداغ تفت دهید.",
      "برنج را به روش کته بپزید و مخلوط مرغ و پیازداغ را هنگام دم کشیدن روی آن بریزید تا عطرش به برنج برود."
    ],
    "stepsEn": [
      "Fry sliced onions in oil, butter, and turmeric until golden.",
      "Toss shredded cooked chicken with onions, black pepper, and saffron or cinnamon for 3 minutes.",
      "Cook kateh rice and layer the fragrant chicken on top while steaming for 15 minutes."
    ],
    "chefNote": "کمی هویج رنده‌شده همراه پیازداغ این پلو را شبیه هویج‌پلو مجلسی می‌کند.",
    "chefNoteEn": "Add grated carrot to the onions for a sweet, festive Havij Polo twist.",
    "economicTip": "بهترین راه تبدیل مرغ باقیمانده به یک غذای کاملاً تازه و خوشمزه.",
    "economicTipEn": "Turns leftover chicken into a brand-new aromatic meal.",
    "substitutes": [
      "می‌توانید با ۱ قاشق رب رنگ قرمز و طعم متفاوتی به مرغ بدهید."
    ],
    "substitutesEn": [
      "Add 1 tbsp tomato paste for a savory red-sauce variation."
    ],
    "visualPalette": [
      "#D97706",
      "#FBBF24",
      "#92400E"
    ],
    "dishStyle": "rice",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 26,
    "name": "هویج‌پلو با مرغ یا گوشت",
    "nameEn": "Havij Polo (Saffron Carrot Rice)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "هویج",
      "مرغ",
      "پیاز"
    ],
    "optionalIngredients": [
      "کره",
      "روغن",
      "زرشک"
    ],
    "timeMinutes": 70,
    "prepMinutes": 20,
    "cookMinutes": 50,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 360,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 174,
      "protein": 10.6,
      "carbs": 24.5,
      "fat": 4.2,
      "fiber": 2.7
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2.5 پیمانه",
        "amountEn": "2.5 cups"
      },
      {
        "name": "هویج",
        "nameEn": "Carrots",
        "amount": "3 عدد بزرگ",
        "amountEn": "3 large"
      },
      {
        "name": "مرغ خردشده",
        "nameEn": "Diced Chicken",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "25 گرم",
        "amountEn": "25g"
      }
    ],
    "steps": [
      "هویج‌ها را خلالی ریز یا درشت رنده کنید و در کره و کمی زعفران و دارچین تفت دهید تا نرم شوند.",
      "پیاز و تکه‌های مرغ را جداگانه با زردچوبه و نمک سرخ کنید و بپزید.",
      "برنج را آبکش کرده و لایه‌لایه با هویج تفت‌داده و مرغ در قابلمه بچینید.",
      "۳۰ دقیقه روی حرارت ملایم دم بگذارید و گرم سرو کنید."
    ],
    "stepsEn": [
      "Julienne or coarsely grate carrots and sauté in butter with saffron and cinnamon until tender.",
      "Sauté onion and diced chicken with turmeric and salt until cooked through.",
      "Parboil and drain rice, then layer rice, saffron carrots, and chicken in the pot.",
      "Steam covered on low heat for 30 minutes and serve warm."
    ],
    "chefNote": "اضافه کردن ۱ قاشق آبلیمو یا کمی زرشک، شیرینی هویج را کاملاً متعادل و ملس می‌کند.",
    "chefNoteEn": "A splash of lemon juice or barberries balances the natural sweetness of carrots.",
    "economicTip": "هویج بسیار ارزان است و غذای بسیار خوش‌رنگ و بچه‌پسندی می‌سازد.",
    "economicTipEn": "Budget-friendly, colorful, and a big hit with kids.",
    "substitutes": [
      "به جای مرغ می‌توانید از گوشت چرخ‌کرده قلقلی یا نسخه گیاهی بدون گوشت استفاده کنید."
    ],
    "substitutesEn": [
      "Use mini beef meatballs or omit meat for a sweet vegetarian rice."
    ],
    "visualPalette": [
      "#EA580C",
      "#F59E0B",
      "#FEF3C7"
    ],
    "dishStyle": "rice",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 27,
    "name": "گوجه‌پلو سریع",
    "nameEn": "Quick Tomato Kateh Rice",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "گوجه",
      "روغن"
    ],
    "optionalIngredients": [
      "پیاز",
      "کره",
      "ماست",
      "تخم‌مرغ"
    ],
    "timeMinutes": 35,
    "prepMinutes": 5,
    "cookMinutes": 30,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 330,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 149,
      "protein": 3.6,
      "carbs": 26.1,
      "fat": 3.3,
      "fiber": 1.8
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2 پیمانه",
        "amountEn": "2 cups"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomatoes",
        "amount": "3 عدد رنده‌شده",
        "amountEn": "3 grated"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "15 گرم",
        "amountEn": "15g"
      }
    ],
    "steps": [
      "گوجه‌ها را رنده کرده و با روغن، نمک و زردچوبه ۵ دقیقه روی حرارت بپزید.",
      "برنج شسته‌شده و ۱.۵ پیمانه آب اضافه کنید تا آبش کشیده شود.",
      "کره را روی برنج بگذارید و ۲۰ دقیقه با حرارت کم دم بگذارید."
    ],
    "stepsEn": [
      "Cook grated tomatoes with oil, salt, and turmeric for 5 minutes.",
      "Add rinsed rice and 1.5 cups water; simmer until liquid absorbs.",
      "Dot with butter, cover, and steam on low heat for 20 minutes."
    ],
    "chefNote": "در ۳۰ دقیقه بدون نیاز به خرد کردن پیاز و سیب‌زمینی آماده می‌شود.",
    "chefNoteEn": "Zero chopping required — ready in 30 minutes.",
    "economicTip": "یکی از اقتصادی‌ترین غذاهای گرم برای روزهای شلوغ.",
    "economicTipEn": "One of the cheapest hot meals for hectic days.",
    "substitutes": [
      "کنار آن ماست چکیده یا نیمرو عالی می‌شود."
    ],
    "substitutesEn": [
      "Pair with yogurt or a fried egg."
    ],
    "visualPalette": [
      "#DC2626",
      "#F87171",
      "#FEF2F2"
    ],
    "dishStyle": "rice",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 28,
    "name": "شویدپلو با تخم‌مرغ یا تن ماهی",
    "nameEn": "Shevid Polo (Fragrant Dill Rice)",
    "category": "پلوها",
    "categoryEn": "Persian Rice Dishes",
    "mainIngredients": [
      "برنج",
      "سبزی",
      "روغن"
    ],
    "optionalIngredients": [
      "کره",
      "تخم‌مرغ",
      "تن ماهی",
      "ماست"
    ],
    "timeMinutes": 45,
    "prepMinutes": 10,
    "cookMinutes": 35,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 330,
    "customUnit": {
      "id": "spatula",
      "labelFa": "هر کفگیر پلو (۸۵ گرم)",
      "labelEn": "Per Rice Scoop (85g)",
      "grams": 85
    },
    "nutritionPer100g": {
      "calories": 154,
      "protein": 4.1,
      "carbs": 27.2,
      "fat": 3.4,
      "fiber": 1.9
    },
    "ingredients": [
      {
        "name": "برنج",
        "nameEn": "Rice",
        "amount": "2 پیمانه",
        "amountEn": "2 cups"
      },
      {
        "name": "سبزی شوید",
        "nameEn": "Fresh/Dried Dill",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      },
      {
        "name": "روغن و کره",
        "nameEn": "Oil & Butter",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "برنج را شسته و با آب، نمک و روغن روی حرارت بگذارید.",
      "وقتی آب برنج به جوش آمد، شوید خردشده (یا خشک) را اضافه کرده و هم بزنید.",
      "پس از کشیده شدن آب، کره بگذارید و ۲۵ دقیقه با دم‌کنی دم بگذارید."
    ],
    "stepsEn": [
      "Place rinsed rice with salted water and oil over medium heat.",
      "Stir in chopped fresh or dried dill once boiling.",
      "Once absorbed, top with butter and steam covered for 25 minutes."
    ],
    "chefNote": "شوید خشک هم اگر قبل از ریختن ۲ دقیقه در آب گرم خیس شود عطر فوق‌العاده‌ای می‌دهد.",
    "chefNoteEn": "Rehydrating dried dill in warm water for 2 minutes boosts its aroma.",
    "economicTip": "بسیار سبک، خوش‌عطر و مناسب برای همراهی با هر پروتئین ساده.",
    "economicTipEn": "Light, aromatic, and pairs effortlessly with eggs, chicken, or tuna.",
    "substitutes": [
      "می‌توانید با نیمرو، تن ماهی یا ماست و خیار سرو کنید."
    ],
    "substitutesEn": [
      "Serve alongside fried eggs, tuna, or cucumber yogurt."
    ],
    "visualPalette": [
      "#15803D",
      "#4ADE80",
      "#FEF9C3"
    ],
    "dishStyle": "rice",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 29,
    "name": "املت گوجه‌فرنگی قهوه‌خانه‌ای",
    "nameEn": "Persian Cafe-Style Tomato Omelette",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "تخم‌مرغ",
      "گوجه",
      "روغن"
    ],
    "optionalIngredients": [
      "پیاز",
      "رب",
      "نان",
      "کره"
    ],
    "timeMinutes": 20,
    "prepMinutes": 5,
    "cookMinutes": 15,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 260,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 148,
      "protein": 8.9,
      "carbs": 5.4,
      "fat": 10.2,
      "fiber": 1.4
    },
    "ingredients": [
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "4 عدد",
        "amountEn": "4 eggs"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomatoes",
        "amount": "3 عدد رنده‌شده",
        "amountEn": "3 grated"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "1 قاشق غذاخوری",
        "amountEn": "1 tbsp"
      },
      {
        "name": "کره و روغن",
        "nameEn": "Butter & Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "نان تازه",
        "nameEn": "Fresh Bread",
        "amount": "به میزان لازم",
        "amountEn": "To serve"
      }
    ],
    "steps": [
      "گوجه‌های رنده‌شده را در تابه بریزید و روی حرارت متوسط بگذارید تا آب اضافه آن کاملاً تبخیر شود.",
      "کره، روغن، ۱ قاشق رب، نمک و فلفل سیاه را اضافه کرده ۳ دقیقه خوب تفت دهید تا سس به روغن بیفتد.",
      "تخم‌مرغ‌ها را داخل سس بشکنید، ۳۰ ثانیه صبر کنید تا سفیده کمی ببندد و سپس به آرامی هم بزنید تا لطیف و پفکی بپزد.",
      "داغ در همان تابه با نان سنگک یا بربری و سبزی سرو کنید."
    ],
    "stepsEn": [
      "Simmer grated tomatoes in a skillet until excess liquid evaporates completely.",
      "Stir in butter, oil, 1 tbsp tomato paste, salt, and black pepper; sauté 3 minutes until glossy.",
      "Crack eggs over the sauce, wait 30 seconds for whites to set slightly, then fold gently until soft and fluffy.",
      "Serve piping hot right from the pan with warm flatbread."
    ],
    "chefNote": "راز املت قهوه‌خانه‌ای، تبخیر کامل آب گوجه قبل از ریختن روغن و شکستن تخم‌مرغ است.",
    "chefNoteEn": "Evaporating tomato water BEFORE adding oil and eggs is the secret to authentic cafe-style omelette.",
    "economicTip": "گوجه‌های نرم و رسیده بهترین طعم را برای املت می‌دهند و از اسراف جلوگیری می‌کنند.",
    "economicTipEn": "Overripe tomatoes actually make the sweetest, richest omelette.",
    "substitutes": [
      "اگر گوجه ندارید، فقط با ۲ قاشق رب و نصف استکان آب هم املت ربی عالی می‌شود."
    ],
    "substitutesEn": [
      "No fresh tomatoes? Sauté 2 tbsp tomato paste with 1/4 cup water for a quick paste omelette."
    ],
    "visualPalette": [
      "#DC2626",
      "#FACC15",
      "#FEF9C3"
    ],
    "dishStyle": "skillet",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 30,
    "name": "نیمرو کلاسیک کره‌ای",
    "nameEn": "Classic Butter Sunny-Side-Up Eggs",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "تخم‌مرغ",
      "روغن"
    ],
    "optionalIngredients": [
      "کره",
      "نان",
      "گوجه"
    ],
    "timeMinutes": 10,
    "prepMinutes": 2,
    "cookMinutes": 8,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 1,
    "servingWeightGrams": 140,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 196,
      "protein": 12.8,
      "carbs": 1.1,
      "fat": 15.6,
      "fiber": 0.0
    },
    "ingredients": [
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "10 گرم",
        "amountEn": "10g"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "1 قاشق چای‌خوری",
        "amountEn": "1 tsp"
      },
      {
        "name": "نان",
        "nameEn": "Bread",
        "amount": "1 عدد",
        "amountEn": "1 flatbread"
      }
    ],
    "steps": [
      "تابه را روی حرارت ملایم گرم کنید و مخلوط کمی روغن و کره را ذوب کنید تا کره نسوزد.",
      "تخم‌مرغ‌ها را با احتیاط در تابه بشکنید تا زرده‌ها سالم بمانند.",
      "روی سفیده کمی نمک و فلفل سیاه بپاشید و با حرارت کم ۳ تا ۴ دقیقه بپزید تا سفیده ببندد و زرده عسلی بماند."
    ],
    "stepsEn": [
      "Warm a skillet over low heat and melt butter with a drop of oil so it does not burn.",
      "Crack eggs gently into the pan keeping yolks intact.",
      "Season whites with salt and black pepper; cook gently 3–4 minutes until whites set and yolks stay golden."
    ],
    "chefNote": "بستن در تابه برای ۴۵ ثانیه آخر بدون برگرداندن، روی سفیده را کاملاً می‌پزد.",
    "chefNoteEn": "Covering the pan for the last 45 seconds sets the top whites cleanly without flipping.",
    "economicTip": "سریع‌ترین وعده پروتئینی و اقتصادی در زیر ۱۰ دقیقه.",
    "economicTipEn": "The fastest high-protein budget meal in under 10 minutes.",
    "substitutes": [
      "در نبود کره، با روغن مایع یا روغن زیتون آماده کنید."
    ],
    "substitutesEn": [
      "Use olive or vegetable oil if you are out of butter."
    ],
    "visualPalette": [
      "#FEF9C3",
      "#F59E0B",
      "#D97706"
    ],
    "dishStyle": "skillet",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 31,
    "name": "نرگسی اسفناج سنتی",
    "nameEn": "Nargesi (Persian Spinach & Eggs)",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "اسفناج",
      "تخم‌مرغ",
      "پیاز",
      "سیر",
      "روغن"
    ],
    "optionalIngredients": [
      "نان",
      "ماست"
    ],
    "timeMinutes": 30,
    "prepMinutes": 10,
    "cookMinutes": 20,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 240,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 134,
      "protein": 9.8,
      "carbs": 5.2,
      "fat": 8.6,
      "fiber": 2.8
    },
    "ingredients": [
      {
        "name": "اسفناج",
        "nameEn": "Spinach",
        "amount": "350 گرم",
        "amountEn": "350g"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "3 عدد",
        "amountEn": "3 eggs"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "2 حبه",
        "amountEn": "2 cloves"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "پیاز خلالی را در روغن و زردچوبه سرخ کنید تا طلایی و کاراملی شود، سپس سیر خردشده را ۱ دقیقه تفت دهید.",
      "اسفناج شسته و خردشده را اضافه کنید و در تابه را ۵ دقیقه بگذارید تا با آب خودش بپزد و سپس آب اضافه آن تبخیر شود.",
      "نمک و فلفل بزنید، سه گودی در اسفناج ایجاد کنید و تخم‌مرغ‌ها را داخل آن بشکنید.",
      "در تابه را ۳ دقیقه ببندید تا سفیده کاملاً ببندد و زرده‌ها مثل گل نرگس بدرخشند."
    ],
    "stepsEn": [
      "Caramelize sliced onion in oil and turmeric, then sauté minced garlic for 1 minute.",
      "Add chopped spinach, cover 5 minutes to wilt, then uncover to evaporate excess moisture.",
      "Season with salt and pepper, make small wells in the spinach, and crack eggs into them.",
      "Cover for 3 minutes until egg whites set while yolks remain golden like narcissus blooms."
    ],
    "chefNote": "اسفناج حجم زیادی دارد اما پس از پخت خیلی کم می‌شود، پس در انتخاب مقدار آن دست‌ودل‌باز باشید.",
    "chefNoteEn": "Spinach shrinks dramatically when cooked, so start with a generous mound.",
    "economicTip": "یک بمب آهن و پروتئین بسیار ارزان و سالم.",
    "economicTipEn": "An iron- and protein-packed vegetarian skillet for very little money.",
    "substitutes": [
      "اگر اسفناج ندارید، با برگ چغندر یا سبزی تره هم بسیار خوشمزه می‌شود."
    ],
    "substitutesEn": [
      "Substitute spinach with Swiss chard or chopped leeks/chives."
    ],
    "visualPalette": [
      "#166534",
      "#FACC15",
      "#FEF9C3"
    ],
    "dishStyle": "skillet",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": false
  },
  {
    "id": 32,
    "name": "سیب‌زمینی تخم‌مرغی (دوپیازه فوری)",
    "nameEn": "Potato & Egg Skillet (Dopiaze)",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "سیب‌زمینی",
      "تخم‌مرغ",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "رب",
      "نان",
      "سبزی"
    ],
    "timeMinutes": 30,
    "prepMinutes": 10,
    "cookMinutes": 20,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 270,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 164,
      "protein": 7.4,
      "carbs": 17.8,
      "fat": 7.2,
      "fiber": 2.2
    },
    "ingredients": [
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "3 عدد متوسط",
        "amountEn": "3 medium"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "سیب‌زمینی‌ها را نگینی کوچک خرد کرده و در روغن با حرارت متوسط سرخ کنید تا نرم و طلایی شوند.",
      "پیاز خردشده، زردچوبه، نمک و فلفل را اضافه کرده ۵ دقیقه دیگر تفت دهید.",
      "تخم‌مرغ‌ها را روی سیب‌زمینی بشکنید، در تابه را ببندید یا هم بزنید تا ببندد.",
      "با نان تازه و کمی جعفری خردشده یا گوجه سرو کنید."
    ],
    "stepsEn": [
      "Dice potatoes small and pan-fry in oil over medium heat until tender and golden.",
      "Add diced onion, turmeric, salt, and pepper; sauté for 5 more minutes.",
      "Crack eggs over the skillet, cover or scramble gently until cooked through.",
      "Serve hot with fresh bread and sliced tomatoes."
    ],
    "chefNote": "خرد کردن نگینی ریز سیب‌زمینی باعث می‌شود بدون نیاز به آب‌پز کردن، در ۱۰ دقیقه کاملاً بپزد.",
    "chefNoteEn": "Small potato dice cooks through in 10 minutes without needing pre-boiling.",
    "economicTip": "یکی از سیرکننده‌ترین و ارزان‌ترین غذاهای خانگی.",
    "economicTipEn": "Super filling and costs next to nothing.",
    "substitutes": [
      "افزودن ۱ قاشق رب گوجه‌فرنگی رنگ و طعم آن را فوق‌العاده می‌کند."
    ],
    "substitutesEn": [
      "Stir in 1 tbsp tomato paste before the eggs for a savory red twist."
    ],
    "visualPalette": [
      "#CA8A04",
      "#FEF08A",
      "#16A34A"
    ],
    "dishStyle": "skillet",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 33,
    "name": "قارچ و تخم‌مرغ (املت قارچ و پنیر)",
    "nameEn": "Mushroom & Cheese Omelette",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "قارچ",
      "تخم‌مرغ",
      "روغن"
    ],
    "optionalIngredients": [
      "کره",
      "پنیر",
      "پیاز",
      "نان"
    ],
    "timeMinutes": 17,
    "prepMinutes": 5,
    "cookMinutes": 12,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 1,
    "servingWeightGrams": 210,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 158,
      "protein": 11.4,
      "carbs": 3.2,
      "fat": 11.1,
      "fiber": 1.1
    },
    "ingredients": [
      {
        "name": "قارچ",
        "nameEn": "Mushrooms",
        "amount": "150 گرم",
        "amountEn": "150g"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "10 گرم",
        "amountEn": "10g"
      },
      {
        "name": "پنیر",
        "nameEn": "Cheese (optional)",
        "amount": "30 گرم",
        "amountEn": "30g"
      }
    ],
    "steps": [
      "قارچ‌های ورقه‌شده را در تابه داغ با کره و حرارت بالا ۳ دقیقه تفت دهید تا طلایی شوند و آب نیندازند.",
      "تخم‌مرغ‌ها را با نمک، فلفل سیاه و آویشن در کاسه هم بزنید و روی قارچ بریزید.",
      "در صورت داشتن پنیر، روی املت بریزید، در تابه را ۲ دقیقه ببندید تا آب شود و سپس تا بزنید."
    ],
    "stepsEn": [
      "Sear sliced mushrooms in hot butter over high heat for 3 minutes until browned.",
      "Whisk eggs with salt, pepper, and oregano; pour evenly over the mushrooms.",
      "Sprinkle optional cheese on top, cover 2 minutes to melt, fold, and serve."
    ],
    "chefNote": "پاشیدن کمی آویشن و فلفل سیاه تازه عطر قارچ را بی‌نظیر می‌کند.",
    "chefNoteEn": "A pinch of dried oregano and cracked black pepper brings out the earthy mushroom flavor.",
    "economicTip": "صبحانه یا شام کم‌کربوهیدرات و سرشار از پروتئین.",
    "economicTipEn": "High-protein, low-carb meal ready in 15 minutes.",
    "substitutes": [
      "بدون پنیر هم کاملاً خوش‌طعم است."
    ],
    "substitutesEn": [
      "Equally tasty without cheese for a lighter version."
    ],
    "visualPalette": [
      "#92400E",
      "#FDE047",
      "#F5F5F4"
    ],
    "dishStyle": "skillet",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 34,
    "name": "سوسیس تخم‌مرغ فوری",
    "nameEn": "Quick Sausage & Egg Skillet",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "سوسیس",
      "تخم‌مرغ",
      "روغن"
    ],
    "optionalIngredients": [
      "پیاز",
      "رب",
      "نان",
      "گوجه"
    ],
    "timeMinutes": 17,
    "prepMinutes": 5,
    "cookMinutes": 12,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 230,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 218,
      "protein": 12.1,
      "carbs": 3.8,
      "fat": 17.2,
      "fiber": 0.5
    },
    "ingredients": [
      {
        "name": "سوسیس",
        "nameEn": "Sausage",
        "amount": "2 عدد",
        "amountEn": "2 links"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "3 عدد",
        "amountEn": "3 eggs"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "1.5 قاشق غذاخوری",
        "amountEn": "1.5 tbsp"
      },
      {
        "name": "نان",
        "nameEn": "Bread",
        "amount": "به میزان لازم",
        "amountEn": "To serve"
      }
    ],
    "steps": [
      "سوسیس‌ها را حلقه‌ای یا نگینی خرد کرده و در روغن با حرارت متوسط سرخ کنید تا برشته شوند.",
      "در صورت تمایل کمی رب یا گوجه خردشده اضافه و تفت دهید.",
      "تخم‌مرغ‌ها را روی سوسیس بشکنید، نمک و فلفل بزنید و پس از بستن سرو کنید."
    ],
    "stepsEn": [
      "Slice sausages and pan-fry over medium heat until lightly browned.",
      "Optionally add a spoon of tomato paste or diced tomato and sauté 1 minute.",
      "Crack eggs over the pan, season, and cook until set."
    ],
    "chefNote": "کمی آویشن و فلفل قرمز طعم سوسیس تخم‌مرغ را بسیار جذاب‌تر می‌کند.",
    "chefNoteEn": "A dash of oregano and chili flakes upgrades this quick classic.",
    "economicTip": "در ۱۵ دقیقه با کمترین ظرف آماده می‌شود.",
    "economicTipEn": "Ready in 15 minutes in a single pan.",
    "substitutes": [
      "با کالباس خردشده هم دقیقاً به همین روش آماده می‌شود."
    ],
    "substitutesEn": [
      "Works just as well with diced deli meat."
    ],
    "visualPalette": [
      "#B91C1C",
      "#FACC15",
      "#F97316"
    ],
    "dishStyle": "skillet",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 35,
    "name": "سیب‌زمینی سرخ‌کرده با تخم‌مرغ و پنیر",
    "nameEn": "Crispy Fries with Egg & Melted Cheese",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "سیب‌زمینی",
      "تخم‌مرغ",
      "روغن"
    ],
    "optionalIngredients": [
      "پنیر",
      "پیاز",
      "نان",
      "گوجه"
    ],
    "timeMinutes": 25,
    "prepMinutes": 10,
    "cookMinutes": 15,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 260,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 192,
      "protein": 8.2,
      "carbs": 19.5,
      "fat": 9.1,
      "fiber": 2.0
    },
    "ingredients": [
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "پنیر",
        "nameEn": "Shredded Cheese",
        "amount": "40 گرم",
        "amountEn": "40g"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "سیب‌زمینی‌ها را خلالی یا نگینی خرد کرده و با نمک و زردچوبه در روغن داغ ترد سرخ کنید.",
      "تخم‌مرغ‌های زده‌شده را روی سیب‌زمینی‌های داغ بریزید.",
      "پنیر را رویش بپاشید و ۲ دقیقه در تابه را ببندید تا تخم‌مرغ بپزد و پنیر کش بیاید."
    ],
    "stepsEn": [
      "Fry diced or matchstick potatoes with turmeric until golden and crisp.",
      "Pour beaten eggs evenly across the crispy potatoes.",
      "Top with cheese and cover for 2 minutes until eggs set and cheese melts."
    ],
    "chefNote": "قبل از سرخ کردن، سیب‌زمینی خردشده را بشویید و خشک کنید تا کاملاً ترد شود.",
    "chefNoteEn": "Rinse and pat dry cut potatoes before frying for maximum crispiness.",
    "economicTip": "غذای محبوب شبانه و بچه‌پسند با حداقل مواد.",
    "economicTipEn": "Kid-friendly late-night favorite using basic staples.",
    "substitutes": [
      "بدون پنیر هم با سس گوجه یا آویشن عالی است."
    ],
    "substitutesEn": [
      "Skip cheese and finish with oregano and ketchup."
    ],
    "visualPalette": [
      "#EAB308",
      "#FDE047",
      "#DC2626"
    ],
    "dishStyle": "skillet",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 36,
    "name": "املت گوجه و فلفل دلمه‌ای (شاکشوکا)",
    "nameEn": "Shakshuka (Spiced Pepper & Tomato Eggs)",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "تخم‌مرغ",
      "گوجه",
      "فلفل دلمه‌ای",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "سیر",
      "رب",
      "پنیر",
      "نان"
    ],
    "timeMinutes": 30,
    "prepMinutes": 10,
    "cookMinutes": 20,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 280,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 132,
      "protein": 8.1,
      "carbs": 7.6,
      "fat": 7.8,
      "fiber": 2.1
    },
    "ingredients": [
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "4 عدد",
        "amountEn": "4 eggs"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomatoes",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "فلفل دلمه‌ای",
        "nameEn": "Bell Pepper",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "2 حبه",
        "amountEn": "2 cloves"
      }
    ],
    "steps": [
      "پیاز و فلفل دلمه‌ای خردشده را ۵ دقیقه در روغن تفت دهید تا نرم شوند، سپس سیر، زیره و پاپریکا بزنید.",
      "گوجه‌های خردشده و ۱ قاشق رب را اضافه کرده ۱۰ دقیقه بجوشانید تا سس غلیظ شود.",
      "حفره‌هایی در سس بسازید، تخم‌مرغ‌ها را بشکنید و در تابه را ببندید تا سفیده ببندد.",
      "با پنیر خردشده یا جعفری تازه و نان گرم سرو کنید."
    ],
    "stepsEn": [
      "Sauté diced onion and bell pepper for 5 minutes until soft, then add garlic, cumin, and paprika.",
      "Add diced tomatoes and 1 tbsp tomato paste; simmer 10 minutes until thick.",
      "Make wells in the sauce, crack in eggs, and cover until whites set.",
      "Garnish with optional crumbled cheese or herbs and serve with warm bread."
    ],
    "chefNote": "عطر زیره سبز و فلفل دلمه‌ای این املت را کاملاً متمایز و رستورانی می‌کند.",
    "chefNoteEn": "Ground cumin and sweet bell pepper give Shakshuka a vibrant restaurant flair.",
    "economicTip": "بسیار پُرحجم، رنگارنگ و اقتصادی برای صبحانه یا شام.",
    "economicTipEn": "Colorful, hearty, and super affordable for breakfast or dinner.",
    "substitutes": [
      "اگر پنیر صبحانه دارید در آخر روی آن خرد کنید."
    ],
    "substitutesEn": [
      "Crumble feta cheese on top just before serving."
    ],
    "visualPalette": [
      "#DC2626",
      "#16A34A",
      "#FACC15"
    ],
    "dishStyle": "skillet",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 37,
    "name": "خاگینه خرما یا ساده صبحانه",
    "nameEn": "Persian Sweet/Savory Khagineh",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "تخم‌مرغ",
      "آرد",
      "ماست",
      "روغن"
    ],
    "optionalIngredients": [
      "گردو",
      "نان"
    ],
    "timeMinutes": 20,
    "prepMinutes": 5,
    "cookMinutes": 15,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 180,
    "customUnit": {
      "id": "piece",
      "labelFa": "هر عدد / برش (۷۵ گرم)",
      "labelEn": "Per Piece / Slice (75g)",
      "grams": 75
    },
    "nutritionPer100g": {
      "calories": 235,
      "protein": 9.2,
      "carbs": 18.4,
      "fat": 13.8,
      "fiber": 1.1
    },
    "ingredients": [
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "3 عدد",
        "amountEn": "3 eggs"
      },
      {
        "name": "ماست",
        "nameEn": "Yogurt",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "آرد",
        "nameEn": "Flour",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "گردو",
        "nameEn": "Walnuts (optional)",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "تخم‌مرغ‌ها را با کمی هل یا وانیل خوب هم بزنید تا کف کند.",
      "ماست و آرد را اضافه کرده هم بزنید تا مایه یکدستی بدون گلوله به دست آید.",
      "در تابه چرب‌شده روی حرارت بسیار ملایم بریزید و در آن را ببندید تا یک طرف پف کرده و طلایی شود، سپس برگردانید.",
      "گرم با کمی عسل، شیره یا گردو سرو کنید."
    ],
    "stepsEn": [
      "Whisk eggs with a pinch of cardamom until light and frothy.",
      "Mix in yogurt and flour until completely smooth.",
      "Pour into an oiled pan over very low heat, cover until puffed and golden, then flip.",
      "Serve warm drizzled with honey, date syrup, or crushed walnuts."
    ],
    "chefNote": "حرارت خیلی کم و در بسته باعث می‌شود خاگینه مثل کیک پف کند.",
    "chefNoteEn": "Very low heat with a covered lid makes Khagineh rise like a fluffy souffle pancake.",
    "economicTip": "در ۱۵ دقیقه یک عصرانه یا صبحانه سنتی و بسیار کم‌هزینه دارید.",
    "economicTipEn": "A cozy traditional breakfast or snack in 15 minutes.",
    "substitutes": [
      "اگر ماست ندارید با ۲ قاشق شیر هم عالی می‌شود."
    ],
    "substitutesEn": [
      "Substitute yogurt with 2 tbsp milk."
    ],
    "visualPalette": [
      "#D97706",
      "#FDE047",
      "#92400E"
    ],
    "dishStyle": "kuku",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 38,
    "name": "پنکیک سریع خانگی",
    "nameEn": "Quick Fluffy Homemade Pancakes",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "آرد",
      "شیر",
      "تخم‌مرغ",
      "روغن"
    ],
    "optionalIngredients": [
      "کره",
      "ماست"
    ],
    "timeMinutes": 20,
    "prepMinutes": 5,
    "cookMinutes": 15,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 190,
    "customUnit": {
      "id": "piece",
      "labelFa": "هر عدد / برش (۷۵ گرم)",
      "labelEn": "Per Piece / Slice (75g)",
      "grams": 75
    },
    "nutritionPer100g": {
      "calories": 224,
      "protein": 6.8,
      "carbs": 31.2,
      "fat": 7.9,
      "fiber": 1.2
    },
    "ingredients": [
      {
        "name": "آرد",
        "nameEn": "Flour",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      },
      {
        "name": "شیر",
        "nameEn": "Milk",
        "amount": "0.75 پیمانه",
        "amountEn": "0.75 cup"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Egg",
        "amount": "1 عدد",
        "amountEn": "1 egg"
      },
      {
        "name": "روغن یا کره ذوب‌شده",
        "nameEn": "Oil or Melted Butter",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "تخم‌مرغ، شیر، ۱ قاشق شکر (یا نمک برای نوع نمکی) و کره ذوب‌شده را با هم مخلوط کنید.",
      "آرد و نصف قاشق چای‌خوری بکینگ‌پودر را اضافه کرده فقط تا حد یکدست شدن هم بزنید.",
      "هر بار یک ملاقه کوچک در تابه نچسب داغ بریزید؛ وقتی حباب‌ها روی سطح ظاهر شدند برگردانید تا طرف دوم طلایی شود."
    ],
    "stepsEn": [
      "Whisk egg, milk, 1 tbsp sugar, and melted butter together.",
      "Fold in flour and 1/2 tsp baking powder just until combined (do not overmix).",
      "Ladle onto a hot non-stick skillet; flip once bubbles form on top and cook until golden."
    ],
    "chefNote": "بیش از حد هم زدن مایه باعث سفت شدن پنکیک می‌شود؛ کمی گلوله ریز اشکالی ندارد.",
    "chefNoteEn": "Avoid overmixing the batter — a few small lumps keep pancakes light and tender.",
    "economicTip": "یک صبحانه محبوب بچه‌پسند با کمترین هزینه.",
    "economicTipEn": "Budget-friendly kid-favorite breakfast.",
    "substitutes": [
      "اگر شیر ندارید از ترکیب ماست و آب استفاده کنید."
    ],
    "substitutesEn": [
      "Use thinned yogurt if out of milk."
    ],
    "visualPalette": [
      "#F59E0B",
      "#FEF3C7",
      "#92400E"
    ],
    "dishStyle": "kuku",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 39,
    "name": "سوسیس بندری تند و خوشمزه",
    "nameEn": "Sosis Bandari (Spicy Persian Sausage & Onion)",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "سوسیس",
      "پیاز",
      "سیب‌زمینی",
      "رب",
      "روغن"
    ],
    "optionalIngredients": [
      "نان",
      "گوجه",
      "فلفل دلمه‌ای"
    ],
    "timeMinutes": 30,
    "prepMinutes": 10,
    "cookMinutes": 20,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 280,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 208,
      "protein": 8.4,
      "carbs": 18.6,
      "fat": 11.2,
      "fiber": 2.3
    },
    "ingredients": [
      {
        "name": "سوسیس",
        "nameEn": "Sausage",
        "amount": "3 عدد",
        "amountEn": "3 links"
      },
      {
        "name": "پیاز",
        "nameEn": "Onions",
        "amount": "2 عدد بزرگ",
        "amountEn": "2 large"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potato",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "پیازهای خلالی را در روغن تفت دهید تا کاملاً سبک و طلایی شوند.",
      "سیب‌زمینی نگینی را جداگانه یا با پیاز سرخ کنید تا نرم شود.",
      "سوسیس‌های حلقه‌ای را اضافه کرده ۵ دقیقه تفت دهید.",
      "رب، پودر کاری، فلفل قرمز، زردچوبه، نمک و نصف استکان آب را اضافه کنید و ۵ دقیقه بپزید تا سس به خورد مواد برود و با نان باگت سرو کنید."
    ],
    "stepsEn": [
      "Sauté sliced onions in oil until deeply golden and soft.",
      "Fry diced potato until tender and lightly browned.",
      "Add sliced sausages and sear for 5 minutes.",
      "Stir in tomato paste, curry powder, chili, turmeric, salt, and 1/4 cup water; simmer 5 minutes and stuff into rolls."
    ],
    "chefNote": "ادویه کاری و پیاز فراوان راز اصلی طعم ساندویچی سوسیس بندری است.",
    "chefNoteEn": "Curry powder and generous caramelized onions create the authentic Bandari street-food taste.",
    "economicTip": "افزودن پیاز و سیب‌زمینی حجم ساندویچ‌ها را دو برابر می‌کند.",
    "economicTipEn": "Onions and potatoes double the yield for a budget crowd-pleaser.",
    "substitutes": [
      "در صورت تمایل فلفل دلمه‌ای خردشده هم اضافه کنید."
    ],
    "substitutesEn": [
      "Add diced bell pepper for extra crunch and sweetness."
    ],
    "visualPalette": [
      "#DC2626",
      "#EA580C",
      "#FACC15"
    ],
    "dishStyle": "skillet",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 40,
    "name": "خوراک قارچ و سیر رستورانی",
    "nameEn": "Garlic Butter Skillet Mushrooms",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "قارچ",
      "سیر",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "کره",
      "نان",
      "پنیر",
      "سبزی"
    ],
    "timeMinutes": 20,
    "prepMinutes": 5,
    "cookMinutes": 15,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 200,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 108,
      "protein": 4.8,
      "carbs": 6.2,
      "fat": 7.6,
      "fiber": 2.1
    },
    "ingredients": [
      {
        "name": "قارچ",
        "nameEn": "Mushrooms",
        "amount": "350 گرم",
        "amountEn": "350g"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "3 حبه",
        "amountEn": "3 cloves"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "کره و روغن",
        "nameEn": "Butter & Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "پیاز خلالی را در روغن تفت دهید تا طلایی شود.",
      "قارچ‌های ورقه‌شده را با شعله بالا تفت دهید تا کاملاً سرخ شوند و آب نیندازند.",
      "سیر رنده‌شده، کره، آبلیمو، نمک، فلفل سیاه و آویشن را اضافه کرده ۲ دقیقه دیگر تفت دهید و با نان گرم سرو کنید."
    ],
    "stepsEn": [
      "Sauté sliced onion until golden.",
      "Sear sliced mushrooms over high heat until nicely browned without steaming.",
      "Toss with minced garlic, butter, lemon juice, salt, pepper, and oregano for 2 minutes; serve hot."
    ],
    "chefNote": "نمک را همیشه در دقیقه آخر بزنید تا قارچ آب نیندازد و آبدار بماند.",
    "chefNoteEn": "Salt mushrooms only at the very end so they brown instead of steaming.",
    "economicTip": "جایگزین گیاهی و سریع برای خوراک‌های گوشتی.",
    "economicTipEn": "Fast, savory plant-based alternative to meat skillets.",
    "substitutes": [
      "می‌توانید در انتها کمی جعفری خردشده یا پنیر رنده‌شده اضافه کنید."
    ],
    "substitutesEn": [
      "Finish with chopped parsley or grated cheese."
    ],
    "visualPalette": [
      "#78350F",
      "#D97706",
      "#16A34A"
    ],
    "dishStyle": "skillet",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": false
  },
  {
    "id": 41,
    "name": "تخم‌مرغ آب‌پز با سیب‌زمینی و کره",
    "nameEn": "Boiled Eggs & Buttered Potatoes",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "تخم‌مرغ",
      "سیب‌زمینی"
    ],
    "optionalIngredients": [
      "کره",
      "نان",
      "سبزی",
      "گوجه"
    ],
    "timeMinutes": 25,
    "prepMinutes": 5,
    "cookMinutes": 20,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 260,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 142,
      "protein": 7.2,
      "carbs": 16.4,
      "fat": 5.4,
      "fiber": 2.1
    },
    "ingredients": [
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "3 عدد متوسط",
        "amountEn": "3 medium"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "3 عدد",
        "amountEn": "3 eggs"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "20 گرم",
        "amountEn": "20g"
      },
      {
        "name": "نان و سبزی",
        "nameEn": "Bread & Herbs",
        "amount": "به میزان لازم",
        "amountEn": "To serve"
      }
    ],
    "steps": [
      "سیب‌زمینی‌ها را بشویید و با آب و نمک ۲۰ دقیقه آب‌پز کنید.",
      "تخم‌مرغ‌ها را ۱۰ دقیقه در آب بجوشانید و سپس در آب سرد بیندازید تا راحت پوست کنده شوند.",
      "سیب‌زمینی و تخم‌مرغ را پوست گرفته، کمی کره، نمک، فلفل سیاه و آویشن بزنید و با نان و سبزی سرو کنید."
    ],
    "stepsEn": [
      "Boil washed potatoes in salted water for 20 minutes until fork-tender.",
      "Hard-boil eggs for 10 minutes, then chill in cold water for easy peeling.",
      "Peel, smash lightly with butter, salt, black pepper, and thyme; serve with fresh bread and herbs."
    ],
    "chefNote": "کاملاً بدون روغن سرخ‌کردنی؛ یکی از سالم‌ترین شام‌های سنتی ایرانی.",
    "chefNoteEn": "Zero frying oil — one of the cleanest, most comforting traditional dinners.",
    "economicTip": "فوق‌العاده ارزان، سالم و مناسب برای ورزشکاران و دانشجویان.",
    "economicTipEn": "Ultra-affordable, wholesome, and great for athletes and students.",
    "substitutes": [
      "می‌توانید کمی کره را با روغن زیتون جایگزین کنید."
    ],
    "substitutesEn": [
      "Swap butter for extra-virgin olive oil."
    ],
    "visualPalette": [
      "#FDE047",
      "#EAB308",
      "#16A34A"
    ],
    "dishStyle": "skillet",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 42,
    "name": "فریتاتای سبزیجات تابه‌ای",
    "nameEn": "Quick Veggie Skillet Frittata",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "تخم‌مرغ",
      "کدو",
      "فلفل دلمه‌ای",
      "گوجه",
      "روغن"
    ],
    "optionalIngredients": [
      "پنیر",
      "پیاز",
      "قارچ"
    ],
    "timeMinutes": 25,
    "prepMinutes": 10,
    "cookMinutes": 15,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 240,
    "customUnit": {
      "id": "piece",
      "labelFa": "هر عدد / برش (۷۵ گرم)",
      "labelEn": "Per Piece / Slice (75g)",
      "grams": 75
    },
    "nutritionPer100g": {
      "calories": 124,
      "protein": 9.1,
      "carbs": 5.8,
      "fat": 7.4,
      "fiber": 2.1
    },
    "ingredients": [
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "4 عدد",
        "amountEn": "4 eggs"
      },
      {
        "name": "کدو",
        "nameEn": "Zucchini",
        "amount": "1 عدد",
        "amountEn": "1 small"
      },
      {
        "name": "فلفل دلمه‌ای",
        "nameEn": "Bell Pepper",
        "amount": "1 عدد",
        "amountEn": "1 small"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomato",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "پنیر",
        "nameEn": "Cheese (optional)",
        "amount": "30 گرم",
        "amountEn": "30g"
      }
    ],
    "steps": [
      "کدو، فلفل دلمه‌ای و پیاز نگینی را ۵ دقیقه در روغن تفت دهید تا نرم شوند.",
      "تخم‌مرغ‌ها را با نمک، فلفل، زردچوبه و آویشن بزنید و روی سبزیجات بریزید.",
      "گوجه‌های حلقه‌ای و پنیر را رویش بچینید و در تابه را ۸ دقیقه با حرارت کم ببندید تا کاملاً ببندد."
    ],
    "stepsEn": [
      "Sauté diced zucchini, bell pepper, and onion for 5 minutes until tender.",
      "Whisk eggs with salt, pepper, turmeric, and oregano; pour over the veggies.",
      "Top with tomato slices and cheese; cover and cook on low heat for 8 minutes until set."
    ],
    "chefNote": "بهترین راه برای استفاده از تکه‌های باقی‌مانده سبزیجات داخل یخچال.",
    "chefNoteEn": "The smartest way to use up any leftover veggies in your fridge.",
    "economicTip": "رنگارنگ، رژیمی و بدون نیاز به فر.",
    "economicTipEn": "Colorful, low-carb, and requires no oven.",
    "substitutes": [
      "هر سبزیجاتی مثل اسفناج، قارچ یا ذرت را می‌توانید جایگزین کنید."
    ],
    "substitutesEn": [
      "Swap in spinach, mushrooms, or corn depending on what you have."
    ],
    "visualPalette": [
      "#16A34A",
      "#FACC15",
      "#EF4444"
    ],
    "dishStyle": "kuku",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 43,
    "name": "کوکو سیب‌زمینی طلایی",
    "nameEn": "Kuku Sibzamini (Persian Potato Patties)",
    "category": "کوکو و کتلت",
    "categoryEn": "Kuku & Cutlets",
    "mainIngredients": [
      "سیب‌زمینی",
      "تخم‌مرغ",
      "روغن"
    ],
    "optionalIngredients": [
      "پیاز",
      "سبزی",
      "نان",
      "گوجه"
    ],
    "timeMinutes": 40,
    "prepMinutes": 15,
    "cookMinutes": 25,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 220,
    "customUnit": {
      "id": "piece",
      "labelFa": "هر عدد / برش (۷۵ گرم)",
      "labelEn": "Per Piece / Slice (75g)",
      "grams": 75
    },
    "nutritionPer100g": {
      "calories": 184,
      "protein": 6.4,
      "carbs": 21.8,
      "fat": 8.1,
      "fiber": 2.4
    },
    "ingredients": [
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "4 عدد متوسط",
        "amountEn": "4 medium"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد کوچک",
        "amountEn": "1 small"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "4 قاشق غذاخوری",
        "amountEn": "4 tbsp"
      }
    ],
    "steps": [
      "سیب‌زمینی‌ها را آب‌پز کرده، پوست بگیرید و پس از خنک شدن ریز رنده کنید.",
      "پیاز رنده‌شده (آب‌گرفته)، تخم‌مرغ، نمک، زردچوبه و فلفل سیاه را اضافه کرده خوب ورز دهید.",
      "مایه را به شکل دایره‌های یکدست فرم دهید و در روغن داغ با حرارت متوسط هر دو طرف را سرخ کنید تا برشته و طلایی شود.",
      "با نان تازه، گوجه و خیارشور سرو کنید."
    ],
    "stepsEn": [
      "Boil potatoes until tender, peel, cool slightly, and finely grate.",
      "Mix with squeezed grated onion, eggs, salt, turmeric, and black pepper until smooth.",
      "Shape into uniform patties and pan-fry in hot oil until deeply golden and crisp on both sides.",
      "Serve warm with flatbread, fresh tomatoes, and pickles."
    ],
    "chefNote": "سرد شدن سیب‌زمینی قبل از مخلوط کردن با تخم‌مرغ باعث می‌شود کوکو اصلاً وا نرود.",
    "chefNoteEn": "Letting boiled potatoes cool before adding eggs keeps the patties from falling apart.",
    "economicTip": "یکی از اقتصادی‌ترین و محبوب‌ترین شام‌های ایرانی.",
    "economicTipEn": "One of Iran’s most beloved, ultra-budget dinners.",
    "substitutes": [
      "اگر مایه کمی شل بود، ۱ قاشق آرد اضافه کنید."
    ],
    "substitutesEn": [
      "Add 1 tbsp flour if the mixture feels too soft."
    ],
    "visualPalette": [
      "#EAB308",
      "#CA8A04",
      "#FEF08A"
    ],
    "dishStyle": "kuku",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 44,
    "name": "کوکو سبزی مجلسی",
    "nameEn": "Kuku Sabzi (Persian Herb Frittata)",
    "category": "کوکو و کتلت",
    "categoryEn": "Kuku & Cutlets",
    "mainIngredients": [
      "سبزی",
      "تخم‌مرغ",
      "روغن"
    ],
    "optionalIngredients": [
      "گردو",
      "زرشک",
      "سیر",
      "نان",
      "ماست"
    ],
    "timeMinutes": 40,
    "prepMinutes": 15,
    "cookMinutes": 25,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 210,
    "customUnit": {
      "id": "piece",
      "labelFa": "هر عدد / برش (۷۵ گرم)",
      "labelEn": "Per Piece / Slice (75g)",
      "grams": 75
    },
    "nutritionPer100g": {
      "calories": 162,
      "protein": 9.4,
      "carbs": 6.8,
      "fat": 11.2,
      "fiber": 3.6
    },
    "ingredients": [
      {
        "name": "سبزی کوکو",
        "nameEn": "Fresh Herb Mix",
        "amount": "350 گرم",
        "amountEn": "350g"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "4 عدد",
        "amountEn": "4 eggs"
      },
      {
        "name": "گردو",
        "nameEn": "Walnuts (optional)",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      },
      {
        "name": "زرشک",
        "nameEn": "Barberries (optional)",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "سبزی کوکو (تره، جعفری، گشنیز، شوید) را ریز خرد کرده و مطمئن شوید کاملاً خشک است.",
      "تخم‌مرغ‌ها، سیر رنده‌شده، نمک، فلفل، زردچوبه، ۱ قاشق آرد و در صورت تمایل گردو و زرشک را با سبزی مخلوط کنید.",
      "در تابه با روغن داغ پهن کنید، در تابه را بگذارید تا یک طرف کاملاً بپزد، سپس برش زده و طرف دیگر را سرخ کنید."
    ],
    "stepsEn": [
      "Finely chop dry fresh herbs (chives, parsley, cilantro, dill).",
      "Whisk eggs with minced garlic, salt, pepper, turmeric, 1 tbsp flour, and optional walnuts/barberries; fold in herbs.",
      "Spread evenly in hot oil, cover until bottom sets, slice into wedges, flip, and brown the other side."
    ],
    "chefNote": "افزودن نصف قاشق چای‌خوری بکینگ‌پودر کوکو سبزی را پفکی و سبک می‌کند.",
    "chefNoteEn": "Half a teaspoon of baking powder makes Kuku Sabzi wonderfully airy and tall.",
    "economicTip": "بدون گردو و زرشک هم کاملاً خوشمزه و به‌صرفه است.",
    "economicTipEn": "Equally delicious and very budget-friendly even without walnuts or barberries.",
    "substitutes": [
      "می‌توانید از سبزی کوکوی خشک خیس‌خورده هم استفاده کنید."
    ],
    "substitutesEn": [
      "Rehydrated dried herbs work great when fresh herbs are scarce."
    ],
    "visualPalette": [
      "#14532D",
      "#16A34A",
      "#991B1B"
    ],
    "dishStyle": "kuku",
    "isVegetarian": true,
    "isStudentFriendly": false,
    "isKidFriendly": false
  },
  {
    "id": 45,
    "name": "کتلت گوشت و سیب‌زمینی",
    "nameEn": "Persian Kotlet (Crispy Beef & Potato Cutlets)",
    "category": "کوکو و کتلت",
    "categoryEn": "Kuku & Cutlets",
    "mainIngredients": [
      "گوشت چرخ‌کرده",
      "سیب‌زمینی",
      "پیاز",
      "تخم‌مرغ",
      "روغن"
    ],
    "optionalIngredients": [
      "نان",
      "گوجه",
      "خیار"
    ],
    "timeMinutes": 45,
    "prepMinutes": 20,
    "cookMinutes": 25,
    "budgetLevel": "متوسط",
    "difficulty": "متوسط",
    "baseServings": 4,
    "servingWeightGrams": 210,
    "customUnit": {
      "id": "piece",
      "labelFa": "هر عدد / برش (۷۵ گرم)",
      "labelEn": "Per Piece / Slice (75g)",
      "grams": 75
    },
    "nutritionPer100g": {
      "calories": 226,
      "protein": 13.4,
      "carbs": 14.8,
      "fat": 12.6,
      "fiber": 1.9
    },
    "ingredients": [
      {
        "name": "گوشت چرخ‌کرده",
        "nameEn": "Ground Beef",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "سیب‌زمینی خام",
        "nameEn": "Raw Potatoes",
        "amount": "3 عدد متوسط",
        "amountEn": "3 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Egg",
        "amount": "1 عدد",
        "amountEn": "1 egg"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "4 قاشق غذاخوری",
        "amountEn": "4 tbsp"
      }
    ],
    "steps": [
      "سیب‌زمینی خام و پیاز را با رنده ریز رنده کنید و آب آن‌ها را با فشار دست کاملاً بگیرید.",
      "گوشت چرخ‌کرده، تخم‌مرغ، نمک، فلفل، زردچوبه و کمی آرد نخودچی یا پودر سوخاری را اضافه و ۵ دقیقه خوب ورز دهید.",
      "مایه را ۱۵ دقیقه در یخچال استراحت دهید تا منسجم شود.",
      "تکه‌های نازک و بیضی فرم دهید و در روغن داغ با حرارت متوسط هر دو طرف را برشته و طلایی سرخ کنید."
    ],
    "stepsEn": [
      "Finely grate raw potatoes and onion, then squeeze out every drop of liquid.",
      "Knead thoroughly with ground beef, egg, salt, pepper, turmeric, and 2 tbsp breadcrumbs for 5 minutes.",
      "Chill the mixture for 15 minutes so it firms up.",
      "Shape into thin oval patties and pan-fry in hot oil until deeply golden and crisp on both sides."
    ],
    "chefNote": "گرفتن کامل آب سیب‌زمینی و پیاز و استراحت ۱۵ دقیقه‌ای، تضمینی برای وا نرفتن کتلت است.",
    "chefNoteEn": "Squeezing out all liquid and chilling 15 minutes guarantees crisp cutlets that never crumble.",
    "economicTip": "می‌توانید نیمی از گوشت را با سویا چرخ‌کرده جایگزین کنید تا هزینه نصف شود.",
    "economicTipEn": "Replace half the beef with hydrated soy crumbles to halve the cost.",
    "substitutes": [
      "در نبود گوشت قرمز از مرغ چرخ‌کرده یا تن ماهی استفاده کنید."
    ],
    "substitutesEn": [
      "Use ground chicken or drained tuna instead of beef."
    ],
    "visualPalette": [
      "#92400E",
      "#B45309",
      "#DC2626"
    ],
    "dishStyle": "kuku",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 46,
    "name": "شامی لپه سنتی",
    "nameEn": "Shami Lapeh (Split Pea & Beef Patties)",
    "category": "کوکو و کتلت",
    "categoryEn": "Kuku & Cutlets",
    "mainIngredients": [
      "گوشت چرخ‌کرده",
      "لپه",
      "تخم‌مرغ",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "نان",
      "سبزی",
      "گوجه"
    ],
    "timeMinutes": 55,
    "prepMinutes": 25,
    "cookMinutes": 30,
    "budgetLevel": "متوسط",
    "difficulty": "متوسط",
    "baseServings": 4,
    "servingWeightGrams": 210,
    "customUnit": {
      "id": "piece",
      "labelFa": "هر عدد / برش (۷۵ گرم)",
      "labelEn": "Per Piece / Slice (75g)",
      "grams": 75
    },
    "nutritionPer100g": {
      "calories": 218,
      "protein": 15.2,
      "carbs": 13.6,
      "fat": 11.4,
      "fiber": 3.2
    },
    "ingredients": [
      {
        "name": "گوشت چرخ‌کرده",
        "nameEn": "Ground Beef",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "لپه پخته",
        "nameEn": "Cooked Split Peas",
        "amount": "0.75 پیمانه",
        "amountEn": "0.75 cup"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "4 قاشق غذاخوری",
        "amountEn": "4 tbsp"
      }
    ],
    "steps": [
      "لپه را بپزید، آبکش کنید و کاملاً له یا چرخ کنید.",
      "پیاز رنده‌شده آب‌گرفته، گوشت چرخ‌کرده، تخم‌مرغ، نمک، زردچوبه و کمی پودر زیره و دارچین را با لپه ورز دهید.",
      "مایه را به شکل دایره‌هایی با یک سوراخ کوچک در وسط فرم دهید تا مغزپخت شود.",
      "در روغن داغ با حرارت ملایم سرخ کنید و با نان و سبزی سرو نمایید."
    ],
    "stepsEn": [
      "Boil split peas until very tender, drain thoroughly, and mash into a smooth paste.",
      "Knead with squeezed grated onion, ground beef, eggs, salt, turmeric, cumin, and cinnamon.",
      "Form round patties with a small center hole so they cook evenly to the core.",
      "Pan-fry over medium-low heat until golden brown; serve with flatbread and herbs."
    ],
    "chefNote": "سوراخ وسط شامی باعث می‌شود روغن داغ به مرکز هم برسد و شامی پفکی و مغزپخت شود.",
    "chefNoteEn": "The center hole lets hot oil cook the middle evenly for a fluffy interior.",
    "economicTip": "لپه حجم مایه را زیاد می‌کند و با گوشت کمتر تعداد شامی بیشتری می‌دهد.",
    "economicTipEn": "Split peas add protein and fiber while stretching the meat much further.",
    "substitutes": [
      "به جای لپه می‌توان از سیب‌زمینی پخته هم استفاده کرد."
    ],
    "substitutesEn": [
      "Substitute boiled mashed potato if out of split peas."
    ],
    "visualPalette": [
      "#78350F",
      "#D97706",
      "#16A34A"
    ],
    "dishStyle": "kuku",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 47,
    "name": "کوکو بادمجان خوشمزه",
    "nameEn": "Kuku Bademjan (Eggplant Frittata)",
    "category": "کوکو و کتلت",
    "categoryEn": "Kuku & Cutlets",
    "mainIngredients": [
      "بادمجان",
      "تخم‌مرغ",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "سیر",
      "گردو",
      "نان",
      "ماست"
    ],
    "timeMinutes": 40,
    "prepMinutes": 15,
    "cookMinutes": 25,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 210,
    "customUnit": {
      "id": "piece",
      "labelFa": "هر عدد / برش (۷۵ گرم)",
      "labelEn": "Per Piece / Slice (75g)",
      "grams": 75
    },
    "nutritionPer100g": {
      "calories": 156,
      "protein": 7.6,
      "carbs": 8.9,
      "fat": 10.2,
      "fiber": 3.4
    },
    "ingredients": [
      {
        "name": "بادمجان",
        "nameEn": "Eggplants",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "3 عدد",
        "amountEn": "3 eggs"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "2 حبه",
        "amountEn": "2 cloves"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "بادمجان‌ها را کبابی یا با روغن کم بپزید، پوست بگیرید و ساطوری کنید.",
      "پیاز و سیر را در تابه تفت دهید تا طلایی شوند و با بادمجان مخلوط کنید تا خنک شود.",
      "تخم‌مرغ‌ها، ۱ قاشق آرد، نمک، فلفل و زردچوبه را اضافه کرده هم بزنید.",
      "در تابه چرب‌شده هر دو طرف را روی حرارت ملایم سرخ کنید تا طلایی شود."
    ],
    "stepsEn": [
      "Roast or pan-soften eggplants, peel, and chop finely.",
      "Sauté onion and garlic until golden; mix with eggplant and let cool slightly.",
      "Beat in eggs, 1 tbsp flour, salt, pepper, and turmeric.",
      "Cook in an oiled skillet over medium-low heat until golden on both sides."
    ],
    "chefNote": "کبابی کردن بادمجان روی شعله، طعم دودی بی‌نظیری به کوکو بادمجان می‌دهد.",
    "chefNoteEn": "Flame-roasting the eggplants gives this kuku an irresistible smoky depth.",
    "economicTip": "بسیار ارزان، گیاهی و سیرکننده.",
    "economicTipEn": "Very affordable, vegetarian, and satisfying.",
    "substitutes": [
      "افزودن کمی گردوی خردشده یا کشک کنار آن طعمش را عالی می‌کند."
    ],
    "substitutesEn": [
      "Add chopped walnuts or serve with a spoon of kashk/yogurt."
    ],
    "visualPalette": [
      "#581C87",
      "#D97706",
      "#FEF08A"
    ],
    "dishStyle": "kuku",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": false
  },
  {
    "id": 48,
    "name": "کوکو کدو سبز رژیمی",
    "nameEn": "Kuku Kadoo (Zucchini Herb Patties)",
    "category": "کوکو و کتلت",
    "categoryEn": "Kuku & Cutlets",
    "mainIngredients": [
      "کدو",
      "تخم‌مرغ",
      "آرد",
      "روغن"
    ],
    "optionalIngredients": [
      "سبزی",
      "پیاز",
      "سیر",
      "ماست"
    ],
    "timeMinutes": 30,
    "prepMinutes": 10,
    "cookMinutes": 20,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 200,
    "customUnit": {
      "id": "piece",
      "labelFa": "هر عدد / برش (۷۵ گرم)",
      "labelEn": "Per Piece / Slice (75g)",
      "grams": 75
    },
    "nutritionPer100g": {
      "calories": 128,
      "protein": 7.4,
      "carbs": 9.6,
      "fat": 6.8,
      "fiber": 2.3
    },
    "ingredients": [
      {
        "name": "کدو سبز",
        "nameEn": "Zucchini",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "آرد",
        "nameEn": "Flour",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "سبزی شوید",
        "nameEn": "Dill (optional)",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "کدوها را رنده کرده، کمی نمک بزنید و ۱۰ دقیقه بگذارید سپس آب اضافه آن را کاملاً با دست بگیرید.",
      "تخم‌مرغ، آرد، شوید خردشده، سیر رنده‌شده، نمک و فلفل سیاه را اضافه کرده مخلوط کنید.",
      "قاشق‌قاشق در تابه با روغن کم بریزید و هر طرف را ۳ تا ۴ دقیقه سرخ کنید تا طلایی شود.",
      "با ماست چکیده و سیر سرو کنید."
    ],
    "stepsEn": [
      "Grate zucchini, toss with a pinch of salt, wait 10 minutes, and squeeze completely dry.",
      "Mix with eggs, flour, chopped dill, grated garlic, salt, and black pepper.",
      "Drop spoonfuls into a lightly oiled pan and fry 3–4 minutes per side until golden.",
      "Serve warm with garlicky thick yogurt."
    ],
    "chefNote": "گرفتن آب کدو مهم‌ترین قدم است تا کوکو ترد شود و خمیر نشود.",
    "chefNoteEn": "Squeezing out zucchini moisture is essential for crisp, non-soggy patties.",
    "economicTip": "کم‌کالری‌ترین کوکوی خانگی و بسیار سریع.",
    "economicTipEn": "The lowest-calorie homemade patty, ready in 30 minutes.",
    "substitutes": [
      "در صورت داشتن پنیر صبحانه، کمی داخل مایه خرد کنید."
    ],
    "substitutesEn": [
      "Crumble a bit of feta cheese into the batter for extra richness."
    ],
    "visualPalette": [
      "#65A30D",
      "#A3E635",
      "#FEF08A"
    ],
    "dishStyle": "kuku",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 49,
    "name": "کتلت مرغ و سیب‌زمینی ترد",
    "nameEn": "Crispy Chicken & Potato Cutlets",
    "category": "کوکو و کتلت",
    "categoryEn": "Kuku & Cutlets",
    "mainIngredients": [
      "مرغ",
      "سیب‌زمینی",
      "تخم‌مرغ",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "نان",
      "گوجه",
      "هویج"
    ],
    "timeMinutes": 35,
    "prepMinutes": 15,
    "cookMinutes": 20,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 210,
    "customUnit": {
      "id": "piece",
      "labelFa": "هر عدد / برش (۷۵ گرم)",
      "labelEn": "Per Piece / Slice (75g)",
      "grams": 75
    },
    "nutritionPer100g": {
      "calories": 194,
      "protein": 15.6,
      "carbs": 13.2,
      "fat": 8.6,
      "fiber": 1.8
    },
    "ingredients": [
      {
        "name": "سینه مرغ چرخ‌شده یا ریزخردشده",
        "nameEn": "Ground/Minced Chicken",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Egg",
        "amount": "1 عدد",
        "amountEn": "1 egg"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "سیب‌زمینی و پیاز را ریز رنده کرده و آبشان را بگیرید.",
      "مرغ چرخ‌شده، تخم‌مرغ، نمک، فلفل، زردچوبه و کمی پودر سیر و آرد را اضافه کرده خوب ورز دهید.",
      "به شکل کتلت فرم دهید و در روغن داغ با حرارت ملایم سرخ کنید تا مغزپخت و طلایی شود."
    ],
    "stepsEn": [
      "Finely grate potato and onion, squeezing out all excess moisture.",
      "Knead with minced chicken, egg, salt, pepper, turmeric, garlic powder, and 1 tbsp flour.",
      "Shape into thin patties and fry over medium-low heat until golden and cooked through."
    ],
    "chefNote": "چون مرغ چربی کمی دارد، اضافه کردن ۱ قاشق ماست یا کمی کره مایه را بسیار نرم و آبدار می‌کند.",
    "chefNoteEn": "Adding 1 tbsp yogurt keeps lean chicken cutlets tender and juicy.",
    "economicTip": "پروتئین بالا با هزینه بسیار کمتر از کتلت گوشت قرمز.",
    "economicTipEn": "High-protein alternative at a fraction of red meat cost.",
    "substitutes": [
      "می‌توانید از مرغ پخته ریش‌ریش‌شده با سیب‌زمینی آب‌پز هم کتلت مرغ بسازید."
    ],
    "substitutesEn": [
      "Leftover cooked shredded chicken + boiled potato works great too."
    ],
    "visualPalette": [
      "#D97706",
      "#F59E0B",
      "#FEF3C7"
    ],
    "dishStyle": "kuku",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 50,
    "name": "کوکو عدس گیاهی و مقوی",
    "nameEn": "Crispy Red/Green Lentil Patties",
    "category": "کوکو و کتلت",
    "categoryEn": "Kuku & Cutlets",
    "mainIngredients": [
      "عدس",
      "سیب‌زمینی",
      "تخم‌مرغ",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "سبزی",
      "نان",
      "سیر"
    ],
    "timeMinutes": 40,
    "prepMinutes": 15,
    "cookMinutes": 25,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 200,
    "customUnit": {
      "id": "piece",
      "labelFa": "هر عدد / برش (۷۵ گرم)",
      "labelEn": "Per Piece / Slice (75g)",
      "grams": 75
    },
    "nutritionPer100g": {
      "calories": 168,
      "protein": 9.2,
      "carbs": 18.4,
      "fat": 6.4,
      "fiber": 4.8
    },
    "ingredients": [
      {
        "name": "عدس",
        "nameEn": "Lentils",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potato",
        "amount": "1 عدد پخته",
        "amountEn": "1 boiled"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "عدس را بپزید تا نرم شود و آبش کاملاً کشیده شود، سپس با گوشت‌کوب له کنید.",
      "سیب‌زمینی پخته رنده‌شده، پیاز رنده‌شده آب‌گرفته، تخم‌مرغ، زیره، زردچوبه و نمک را مخلوط کنید.",
      "در روغن داغ قاشق‌قاشق یا به شکل کتلت سرخ کنید تا دو طرف برشته شود."
    ],
    "stepsEn": [
      "Boil lentils until soft and dry, then mash well.",
      "Combine with grated boiled potato, squeezed grated onion, eggs, cumin, turmeric, and salt.",
      "Pan-fry patties in hot oil until crisp and golden on both sides."
    ],
    "chefNote": "طعم این کوکو با زیره و پودر سیر بسیار شبیه شامی سنتی می‌شود.",
    "chefNoteEn": "Cumin and garlic powder give these lentil patties a savory, meaty aroma.",
    "economicTip": "جایگزین ۱۰۰٪ گیاهی و فوق‌العاده ارزان برای کتلت.",
    "economicTipEn": "A 100% vegetarian, ultra-budget alternative to beef cutlets.",
    "substitutes": [
      "با نان و گوجه و خیارشور مثل ساندویچ کتلت سرو کنید."
    ],
    "substitutesEn": [
      "Serve in a sandwich roll with tomatoes and pickles."
    ],
    "visualPalette": [
      "#78350F",
      "#CA8A04",
      "#16A34A"
    ],
    "dishStyle": "kuku",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 51,
    "name": "کوکو قارچ و سیب‌زمینی",
    "nameEn": "Mushroom & Potato Kuku",
    "category": "کوکو و کتلت",
    "categoryEn": "Kuku & Cutlets",
    "mainIngredients": [
      "قارچ",
      "سیب‌زمینی",
      "تخم‌مرغ",
      "روغن"
    ],
    "optionalIngredients": [
      "پیاز",
      "پنیر",
      "نان"
    ],
    "timeMinutes": 35,
    "prepMinutes": 15,
    "cookMinutes": 20,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 210,
    "customUnit": {
      "id": "piece",
      "labelFa": "هر عدد / برش (۷۵ گرم)",
      "labelEn": "Per Piece / Slice (75g)",
      "grams": 75
    },
    "nutritionPer100g": {
      "calories": 162,
      "protein": 7.6,
      "carbs": 15.8,
      "fat": 7.8,
      "fiber": 2.3
    },
    "ingredients": [
      {
        "name": "قارچ",
        "nameEn": "Mushrooms",
        "amount": "200 گرم",
        "amountEn": "200g"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "2 عدد پخته",
        "amountEn": "2 boiled"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "3 عدد",
        "amountEn": "3 eggs"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "قارچ نگینی را با حرارت بالا تفت دهید تا آبش کاملاً کشیده و طلایی شود.",
      "سیب‌زمینی پخته رنده‌شده، قارچ خنک‌شده، تخم‌مرغ، آویشن، نمک و فلفل را مخلوط کنید.",
      "در تابه با روغن داغ پهن کرده و هر دو طرف را سرخ کنید."
    ],
    "stepsEn": [
      "Sauté diced mushrooms on high heat until dry and browned.",
      "Mix grated boiled potatoes, cooled mushrooms, eggs, oregano, salt, and pepper.",
      "Spread in an oiled skillet and cook both sides until golden."
    ],
    "chefNote": "حتماً اجازه دهید قارچ خنک شود سپس به تخم‌مرغ اضافه کنید.",
    "chefNoteEn": "Cool the sautéed mushrooms before mixing with eggs.",
    "economicTip": "خوشمزه، سریع و بدون نیاز به گوشت.",
    "economicTipEn": "Tasty, quick, and meat-free.",
    "substitutes": [
      "کمی پنیر پیتزا روی کوکو در ۲ دقیقه آخر طعم آن را فوق‌العاده می‌کند."
    ],
    "substitutesEn": [
      "Melt a little cheese on top in the last 2 minutes."
    ],
    "visualPalette": [
      "#92400E",
      "#EAB308",
      "#F5F5F4"
    ],
    "dishStyle": "kuku",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 52,
    "name": "کوکو ذرت و پنیر بچه‌پسند",
    "nameEn": "Sweet Corn & Cheese Fritters",
    "category": "کوکو و کتلت",
    "categoryEn": "Kuku & Cutlets",
    "mainIngredients": [
      "ذرت",
      "تخم‌مرغ",
      "آرد",
      "روغن"
    ],
    "optionalIngredients": [
      "پنیر",
      "فلفل دلمه‌ای",
      "سبزی"
    ],
    "timeMinutes": 25,
    "prepMinutes": 10,
    "cookMinutes": 15,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 190,
    "customUnit": {
      "id": "piece",
      "labelFa": "هر عدد / برش (۷۵ گرم)",
      "labelEn": "Per Piece / Slice (75g)",
      "grams": 75
    },
    "nutritionPer100g": {
      "calories": 176,
      "protein": 8.2,
      "carbs": 20.4,
      "fat": 7.1,
      "fiber": 2.5
    },
    "ingredients": [
      {
        "name": "ذرت پخته",
        "nameEn": "Sweet Corn",
        "amount": "1.5 پیمانه",
        "amountEn": "1.5 cups"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "آرد",
        "nameEn": "Flour",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      },
      {
        "name": "پنیر",
        "nameEn": "Cheese",
        "amount": "40 گرم",
        "amountEn": "40g"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "ذرت پخته (آب‌گرفته) را با تخم‌مرغ، آرد، پنیر رنده‌شده، نمک، فلفل و آویشن مخلوط کنید.",
      "در تابه نچسب با روغن کم قاشق‌قاشق بریزید و کمی پهن کنید.",
      "هر طرف را ۳ دقیقه با حرارت ملایم سرخ کنید تا طلایی و ترد شوند."
    ],
    "stepsEn": [
      "Mix drained sweet corn, eggs, flour, grated cheese, salt, pepper, and oregano.",
      "Drop spoonfuls into a lightly oiled non-stick pan and flatten slightly.",
      "Fry 3 minutes per side over medium-low heat until crisp and golden."
    ],
    "chefNote": "بچه‌ها عاشق طعم شیرین و بافت ترد این کوکو هستند.",
    "chefNoteEn": "Kids love the sweet crunch of these golden corn fritters.",
    "economicTip": "در ۲۵ دقیقه آماده می‌شود و برای مدرسه یا عصرانه عالی است.",
    "economicTipEn": "Ready in 25 minutes; ideal for lunchboxes or snacks.",
    "substitutes": [
      "در نبود پنیر، کمی سیب‌زمینی رنده‌شده اضافه کنید."
    ],
    "substitutesEn": [
      "Add grated potato if you have no cheese."
    ],
    "visualPalette": [
      "#FACC15",
      "#EA580C",
      "#16A34A"
    ],
    "dishStyle": "kuku",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 53,
    "name": "کباب تابه‌ای مجلسی با گوجه",
    "nameEn": "Kabab Tabe-i (Persian Pan Kebab)",
    "category": "کباب و خوراک",
    "categoryEn": "Kebabs & Roasts",
    "mainIngredients": [
      "گوشت چرخ‌کرده",
      "پیاز",
      "گوجه",
      "روغن"
    ],
    "optionalIngredients": [
      "رب",
      "برنج",
      "نان",
      "کره"
    ],
    "timeMinutes": 35,
    "prepMinutes": 10,
    "cookMinutes": 25,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 240,
    "customUnit": {
      "id": "skewer",
      "labelFa": "هر سیخ / برش کباب (۹۵ گرم)",
      "labelEn": "Per Skewer / Strip (95g)",
      "grams": 95
    },
    "nutritionPer100g": {
      "calories": 212,
      "protein": 15.8,
      "carbs": 4.9,
      "fat": 14.4,
      "fiber": 1.1
    },
    "ingredients": [
      {
        "name": "گوشت چرخ‌کرده",
        "nameEn": "Ground Beef",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomatoes",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "کره و روغن",
        "nameEn": "Butter & Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "پیاز را ریز رنده کنید و آبش را بگیرید، سپس با گوشت چرخ‌کرده، نمک، فلفل سیاه و کمی زعفران ۵ دقیقه خوب ورز دهید.",
      "مایه را به ضخامت یکسان کف تابه چرب‌شده پهن کنید و با کاردک به شکل نوارهای کبابی برش بزنید.",
      "روی حرارت متوسط بگذارید تا یک طرف سرخ شود و آب گوشت کشیده شود، سپس برگردانید.",
      "گوجه‌های نصف‌شده را کنار کباب بچینید و در صورت تمایل ۱ قاشق رب رقیق‌شده با آب و کره اضافه کنید و ۱۰ دقیقه با در بسته بپزید."
    ],
    "stepsEn": [
      "Finely grate onion, squeeze out liquid, and knead with ground beef, salt, pepper, and saffron for 5 minutes.",
      "Press evenly across an oiled skillet and score into kebab strips with a spatula.",
      "Cook over medium heat until browned underneath, then flip the strips.",
      "Nestle halved tomatoes alongside, add optional butter and thinned tomato paste, and cover for 10 minutes."
    ],
    "chefNote": "پاشیدن کمی سماق هنگام سرو، عطر کباب ذغالی را تداعی می‌کند.",
    "chefNoteEn": "Dust with sumac right before serving for authentic Persian kebab aroma.",
    "economicTip": "مخلوط گوشت و مرغ چرخ‌کرده هم تردتر می‌شود و هم هزینه را کاهش می‌دهد.",
    "economicTipEn": "A 50/50 blend of ground beef and chicken is both tender and budget-friendly.",
    "substitutes": [
      "با برنج کته یا نان تازه و سبزی سرو کنید."
    ],
    "substitutesEn": [
      "Serve over saffron rice or wrapped in warm flatbread."
    ],
    "visualPalette": [
      "#7C2D12",
      "#DC2626",
      "#F59E0B"
    ],
    "dishStyle": "kebab",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 54,
    "name": "جوجه تابه‌ای زعفرانی",
    "nameEn": "Joojeh Tabe-i (Saffron Pan Chicken)",
    "category": "کباب و خوراک",
    "categoryEn": "Kebabs & Roasts",
    "mainIngredients": [
      "مرغ",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "ماست",
      "کره",
      "گوجه",
      "برنج",
      "نان"
    ],
    "timeMinutes": 35,
    "prepMinutes": 15,
    "cookMinutes": 20,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 230,
    "customUnit": {
      "id": "skewer",
      "labelFa": "هر سیخ / برش کباب (۹۵ گرم)",
      "labelEn": "Per Skewer / Strip (95g)",
      "grams": 95
    },
    "nutritionPer100g": {
      "calories": 176,
      "protein": 21.4,
      "carbs": 3.6,
      "fat": 8.4,
      "fiber": 0.6
    },
    "ingredients": [
      {
        "name": "سینه یا ران مرغ مکعبی",
        "nameEn": "Cubed Chicken",
        "amount": "350 گرم",
        "amountEn": "350g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "ماست",
        "nameEn": "Yogurt",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "کره و روغن",
        "nameEn": "Butter & Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomatoes",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      }
    ],
    "steps": [
      "تکه‌های مرغ را با پیاز خلالی، ماست، زعفران دم‌کرده، آبلیمو، نمک و فلفل ۱۵ تا ۳۰ دقیقه مزه‌دار کنید.",
      "تابه را با روغن و کره داغ کرده و تکه‌های مرغ را بدون شلوغ کردن تابه روی حرارت متوسط رو به بالا سرخ کنید.",
      "وقتی مرغ طلایی شد، گوجه‌های نصف‌شده را کنار آن تفت دهید تا کبابی شوند.",
      "با برنج زعفرانی یا نان تازه و سماق سرو کنید."
    ],
    "stepsEn": [
      "Marinate cubed chicken with sliced onion, yogurt, brewed saffron, lemon juice, salt, and pepper for 15–30 minutes.",
      "Heat oil and butter in a wide skillet and sear chicken over medium-high heat without crowding.",
      "Once golden brown, sear halved tomatoes in the same pan until blistered.",
      "Serve with saffron rice or warm flatbread and sumac."
    ],
    "chefNote": "ماست از خشک شدن سینه مرغ جلوگیری می‌کند و آن را فوق‌العاده آبدار نگه می‌دارد.",
    "chefNoteEn": "Yogurt tenderizes chicken breast and locks in juiciness.",
    "economicTip": "سریع، پرپروتئین و بسیار مناسب برای رژیم‌های ورزشی.",
    "economicTipEn": "Fast, high-protein, and ideal for fitness-focused meals.",
    "substitutes": [
      "اگر ماست ندارید، کمی روغن مایع و آبلیمو برای مزه‌دار کردن کافی است."
    ],
    "substitutesEn": [
      "Skip yogurt and marinate with oil, lemon juice, and onion."
    ],
    "visualPalette": [
      "#D97706",
      "#F59E0B",
      "#DC2626"
    ],
    "dishStyle": "kebab",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 55,
    "name": "مرغ و سیب‌زمینی تابه‌ای (خوراک فوری)",
    "nameEn": "One-Pan Chicken & Potatoes",
    "category": "کباب و خوراک",
    "categoryEn": "Kebabs & Roasts",
    "mainIngredients": [
      "مرغ",
      "سیب‌زمینی",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "رب",
      "گوجه",
      "سیر",
      "فلفل دلمه‌ای",
      "نان"
    ],
    "timeMinutes": 45,
    "prepMinutes": 10,
    "cookMinutes": 35,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 310,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 154,
      "protein": 13.8,
      "carbs": 13.6,
      "fat": 5.1,
      "fiber": 1.9
    },
    "ingredients": [
      {
        "name": "مرغ خردشده",
        "nameEn": "Cubed Chicken",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "2 عدد بزرگ",
        "amountEn": "2 large"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "1 قاشق غذاخوری",
        "amountEn": "1 tbsp"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "پیاز و تکه‌های مرغ را در روغن با زردچوبه و فلفل تفت دهید تا مرغ رنگ عوض کند.",
      "سیب‌زمینی‌های مکعبی و فلفل دلمه‌ای را اضافه کرده ۵ دقیقه تفت دهید.",
      "رب را در گوشه تابه سرخ کنید، نصف لیوان آب جوش و نمک اضافه کرده و در تابه را ۲۰ دقیقه ببندید تا مواد کاملاً بپزند و سس غلیظ شود."
    ],
    "stepsEn": [
      "Sauté onion and cubed chicken with turmeric and pepper until chicken browns.",
      "Add cubed potatoes and optional bell pepper; sauté 5 minutes.",
      "Bloom tomato paste in the pan, add 1/2 cup boiling water and salt, and simmer covered 20 minutes until tender."
    ],
    "chefNote": "خرد کردن یک‌اندازه مرغ و سیب‌زمینی باعث می‌شود همزمان و یکدست بپزند.",
    "chefNoteEn": "Cutting chicken and potatoes to similar bite-size cubes ensures even cooking.",
    "economicTip": "یک غذای کامل تک‌تابه‌ای که نیاز به برنج ندارد.",
    "economicTipEn": "A complete one-pan meal that needs no side rice.",
    "substitutes": [
      "می‌توانید به جای رب از ۲ عدد گوجه خردشده استفاده کنید."
    ],
    "substitutesEn": [
      "Use 2 diced fresh tomatoes instead of tomato paste."
    ],
    "visualPalette": [
      "#C2410C",
      "#F59E0B",
      "#16A34A"
    ],
    "dishStyle": "skillet",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 56,
    "name": "خوراک مرغ مجلسی با هویج",
    "nameEn": "Braised Chicken with Carrots & Saffron",
    "category": "کباب و خوراک",
    "categoryEn": "Kebabs & Roasts",
    "mainIngredients": [
      "مرغ",
      "پیاز",
      "رب",
      "هویج",
      "روغن"
    ],
    "optionalIngredients": [
      "سیب‌زمینی",
      "سیر",
      "برنج",
      "فلفل دلمه‌ای"
    ],
    "timeMinutes": 65,
    "prepMinutes": 15,
    "cookMinutes": 50,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 320,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 148,
      "protein": 15.2,
      "carbs": 8.4,
      "fat": 6.1,
      "fiber": 1.8
    },
    "ingredients": [
      {
        "name": "مرغ",
        "nameEn": "Chicken Pieces",
        "amount": "3 تکه",
        "amountEn": "3 pieces"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "هویج",
        "nameEn": "Carrots",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "تکه‌های مرغ را با زردچوبه در روغن سرخ کنید تا پوست آن طلایی شود.",
      "پیاز، سیر و هویج حلقه‌ای را تفت دهید و رب را خوب سرخ کنید.",
      "۲ لیوان آب جوش، نمک، فلفل و زعفران اضافه کرده و مرغ را ۴۵ دقیقه با حرارت ملایم بپزید تا سس غلیظ و لعاب‌دار شود."
    ],
    "stepsEn": [
      "Sear chicken pieces with turmeric in oil until golden brown.",
      "Sauté onion, garlic, and sliced carrots; bloom tomato paste thoroughly.",
      "Add 2 cups boiling water, salt, pepper, and saffron; braise covered 45 minutes until sauce thickens."
    ],
    "chefNote": "اضافه کردن ۱ قاشق کره و کمی آبلیمو در ۵ دقیقه آخر، سس مرغ را مثل مجالس عروسی براق می‌کند.",
    "chefNoteEn": "Finish with 1 tbsp butter and a splash of lemon juice for a glossy banquet-style glaze.",
    "economicTip": "با نان یا برنج سرو می‌شود و بسیار به‌صرفه است.",
    "economicTipEn": "Versatile and budget-friendly with either rice or flatbread.",
    "substitutes": [
      "در نبود هویج با سیب‌زمینی و فلفل دلمه‌ای بپزید."
    ],
    "substitutesEn": [
      "Use potatoes and bell pepper if out of carrots."
    ],
    "visualPalette": [
      "#EA580C",
      "#D97706",
      "#FEF08A"
    ],
    "dishStyle": "stew",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 57,
    "name": "کوفته قلقلی با سس گوجه و سیب‌زمینی",
    "nameEn": "Persian Mini Meatballs in Tomato Sauce",
    "category": "کباب و خوراک",
    "categoryEn": "Kebabs & Roasts",
    "mainIngredients": [
      "گوشت چرخ‌کرده",
      "پیاز",
      "رب",
      "سیب‌زمینی",
      "روغن"
    ],
    "optionalIngredients": [
      "گوجه",
      "نان",
      "برنج"
    ],
    "timeMinutes": 45,
    "prepMinutes": 15,
    "cookMinutes": 30,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 290,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 176,
      "protein": 11.4,
      "carbs": 13.8,
      "fat": 8.6,
      "fiber": 1.9
    },
    "ingredients": [
      {
        "name": "گوشت چرخ‌کرده",
        "nameEn": "Ground Beef",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "گوشت چرخ‌کرده را با ۱ پیاز رنده‌شده آب‌گرفته، نمک، فلفل، زردچوبه و ۱ قاشق آرد ورز داده و قلقلی‌های ریز درست کنید.",
      "قلقلی‌ها را در تابه با کمی روغن تفت دهید تا خودشان را بگیرند و طلایی شوند.",
      "پیاز دوم و رب را تفت داده، ۱.۵ لیوان آب جوش و سیب‌زمینی مکعبی را اضافه کنید.",
      "قلقلی‌ها را داخل سس بگذارید و ۲۰ دقیقه با حرارت ملایم بپزید تا جا بیفتد."
    ],
    "stepsEn": [
      "Knead ground beef with 1 squeezed grated onion, salt, pepper, turmeric, and 1 tbsp flour; roll into bite-size meatballs.",
      "Brown meatballs lightly in a skillet and set aside.",
      "Sauté second onion and tomato paste, add 1.5 cups boiling water and cubed potatoes.",
      "Return meatballs to the sauce and simmer covered 20 minutes until thick."
    ],
    "chefNote": "غذا بسیار مورد علاقه بچه‌هاست و هم با نان و هم با برنج عالی می‌شود.",
    "chefNoteEn": "A huge hit with kids — delicious with both flatbread and rice.",
    "economicTip": "قلقلی ریز کردن گوشت باعث می‌شود با ۲۵۰ گرم گوشت یک قابلمه کامل داشته باشید.",
    "economicTipEn": "Making bite-sized meatballs stretches 250g of beef into a generous family pot.",
    "substitutes": [
      "می‌توانید با مرغ چرخ‌کرده هم همین قلقلی‌ها را درست کنید."
    ],
    "substitutesEn": [
      "Works wonderfully with ground chicken as well."
    ],
    "visualPalette": [
      "#B91C1C",
      "#92400E",
      "#F59E0B"
    ],
    "dishStyle": "stew",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 58,
    "name": "واویشکا شمالی (خوراک گوشت و گوجه)",
    "nameEn": "Vavishka (Northern Persian Spiced Beef Skillet)",
    "category": "کباب و خوراک",
    "categoryEn": "Kebabs & Roasts",
    "mainIngredients": [
      "گوشت چرخ‌کرده",
      "پیاز",
      "گوجه",
      "رب",
      "روغن"
    ],
    "optionalIngredients": [
      "سیب‌زمینی",
      "تخم‌مرغ",
      "نان",
      "برنج"
    ],
    "timeMinutes": 35,
    "prepMinutes": 10,
    "cookMinutes": 25,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 270,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 186,
      "protein": 12.6,
      "carbs": 9.8,
      "fat": 10.8,
      "fiber": 1.7
    },
    "ingredients": [
      {
        "name": "گوشت چرخ‌کرده",
        "nameEn": "Ground Beef",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomatoes",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potato (optional)",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "1 قاشق غذاخوری",
        "amountEn": "1 tbsp"
      }
    ],
    "steps": [
      "پیازهای خلالی را سرخ کرده، گوشت چرخ‌کرده و زردچوبه و فلفل سیاه را اضافه و خوب تفت دهید.",
      "رب و گوجه‌های نگینی را اضافه کنید تا آب گوجه کشیده و سس غلیظ شود.",
      "سیب‌زمینی نگینی سرخ‌شده و کمی آبغوره یا آبلیمو اضافه کنید و ۵ دقیقه دیگر روی حرارت ملایم بگذارید.",
      "در صورت تمایل ۲ تخم‌مرغ روی آن بشکنید و با کته یا نان سرو کنید."
    ],
    "stepsEn": [
      "Fry sliced onions, brown ground beef with turmeric and black pepper.",
      "Stir in tomato paste and diced tomatoes; cook down into a thick savory sauce.",
      "Fold in fried diced potatoes and a splash of sour grape juice or lemon; simmer 5 minutes.",
      "Optionally crack 2 eggs on top and serve with kateh rice or bread."
    ],
    "chefNote": "چاشنی آبغوره یا کمی رب انار طعم اصیل گیلانی به واویشکا می‌دهد.",
    "chefNoteEn": "A touch of sour grape juice or pomegranate molasses gives authentic Gilan flavor.",
    "economicTip": "سریع‌تر از خورشت و بسیار سیرکننده.",
    "economicTipEn": "Much faster than a stew yet deeply satisfying.",
    "substitutes": [
      "نسخه اقتصادی‌تر با سویا یا قارچ هم بسیار خوشمزه است."
    ],
    "substitutesEn": [
      "Mushrooms or soy crumbles make an affordable meatless version."
    ],
    "visualPalette": [
      "#991B1B",
      "#B45309",
      "#FACC15"
    ],
    "dishStyle": "skillet",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 59,
    "name": "خوراک تن ماهی و سیب‌زمینی تند",
    "nameEn": "Spiced Tuna & Potato Skillet",
    "category": "کباب و خوراک",
    "categoryEn": "Kebabs & Roasts",
    "mainIngredients": [
      "تن ماهی",
      "سیب‌زمینی",
      "پیاز",
      "رب",
      "روغن"
    ],
    "optionalIngredients": [
      "گوجه",
      "نان",
      "فلفل دلمه‌ای"
    ],
    "timeMinutes": 35,
    "prepMinutes": 10,
    "cookMinutes": 25,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 290,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 168,
      "protein": 13.2,
      "carbs": 15.4,
      "fat": 6.2,
      "fiber": 2.1
    },
    "ingredients": [
      {
        "name": "تن ماهی",
        "nameEn": "Canned Tuna",
        "amount": "1 قوطی",
        "amountEn": "1 can"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "1 قاشق غذاخوری",
        "amountEn": "1 tbsp"
      }
    ],
    "steps": [
      "قوطی تن ماهی را ۲۰ دقیقه در آب بجوشانید.",
      "پیاز و سیب‌زمینی نگینی را در روغن سرخ کنید تا سیب‌زمینی نرم و طلایی شود.",
      "رب، ادویه کاری، فلفل و نصف استکان آب اضافه کنید تا سس جمع شود.",
      "تن ماهی را اضافه کرده ۵ دقیقه آرام هم بزنید تا طعم‌ها ترکیب شوند و با نان سرو کنید."
    ],
    "stepsEn": [
      "Boil the unopened tuna can for 20 minutes.",
      "Fry diced onion and potatoes in oil until potatoes are tender and golden.",
      "Stir in tomato paste, curry powder, chili, and 1/4 cup water.",
      "Fold in drained tuna, warm through for 5 minutes, and serve with bread."
    ],
    "chefNote": "افزودن سیب‌زمینی یک قوطی تن ماهی را به راحتی برای ۲ تا ۳ نفر کافی می‌کند.",
    "chefNoteEn": "Potatoes stretch a single can of tuna to easily feed 2–3 people.",
    "economicTip": "یکی از بهترین غذاهای دانشجویی پرپروتئین.",
    "economicTipEn": "One of the best high-protein student skillets.",
    "substitutes": [
      "می‌توانید به جای سیب‌زمینی از ذرت یا لوبیا پخته استفاده کنید."
    ],
    "substitutesEn": [
      "Swap potatoes for corn or cooked beans."
    ],
    "visualPalette": [
      "#C2410C",
      "#0D9488",
      "#F59E0B"
    ],
    "dishStyle": "skillet",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 60,
    "name": "شنیتسل مرغ خانگی ترد",
    "nameEn": "Crispy Homemade Chicken Schnitzel",
    "category": "کباب و خوراک",
    "categoryEn": "Kebabs & Roasts",
    "mainIngredients": [
      "مرغ",
      "تخم‌مرغ",
      "آرد",
      "روغن"
    ],
    "optionalIngredients": [
      "نان",
      "سیب‌زمینی",
      "کاهو",
      "گوجه"
    ],
    "timeMinutes": 30,
    "prepMinutes": 15,
    "cookMinutes": 15,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 220,
    "customUnit": {
      "id": "skewer",
      "labelFa": "هر سیخ / برش کباب (۹۵ گرم)",
      "labelEn": "Per Skewer / Strip (95g)",
      "grams": 95
    },
    "nutritionPer100g": {
      "calories": 232,
      "protein": 21.8,
      "carbs": 14.2,
      "fat": 9.8,
      "fiber": 0.9
    },
    "ingredients": [
      {
        "name": "سینه مرغ ورقه‌ای",
        "nameEn": "Thin Chicken Cutlets",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Egg",
        "amount": "1 عدد",
        "amountEn": "1 egg"
      },
      {
        "name": "آرد",
        "nameEn": "Flour",
        "amount": "4 قاشق غذاخوری",
        "amountEn": "4 tbsp"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "4 قاشق غذاخوری",
        "amountEn": "4 tbsp"
      }
    ],
    "steps": [
      "سینه مرغ را به ورقه‌های نازک برش دهید و با بیفتک‌کوب کمی بکوبید تا ضخامت یکسان داشته باشد.",
      "مرغ را با نمک، فلفل، پودر سیر، پاپریکا و آبلیمو ۱۰ دقیقه مزه‌دار کنید.",
      "ابتدا در آرد، سپس در تخم‌مرغ زده‌شده و دوباره در آرد (یا پودر سوخاری) بغلتانید.",
      "در روغن داغ هر طرف را ۴ دقیقه سرخ کنید تا طلایی و کاملاً ترد شود."
    ],
    "stepsEn": [
      "Slice chicken breast thinly and pound lightly to even thickness.",
      "Season with salt, pepper, garlic powder, paprika, and lemon juice for 10 minutes.",
      "Dredge in flour, dip in beaten egg, then coat in flour or breadcrumbs.",
      "Pan-fry in hot oil 4 minutes per side until golden and crispy."
    ],
    "chefNote": "پودر کردن نان خشک خانگی بهترین و ارزان‌ترین پودر سوخاری را برای شنیتسل می‌سازد.",
    "chefNoteEn": "Crushed toasted leftover bread makes the crispiest free breadcrumbs.",
    "economicTip": "بسیار محبوب کودکان و بسیار ارزان‌تر از فست‌فود بیرونی.",
    "economicTipEn": "Huge kid favorite at a fraction of restaurant takeout prices.",
    "substitutes": [
      "با سیب‌زمینی سرخ‌کرده یا داخل ساندویچ کاهو و گوجه سرو کنید."
    ],
    "substitutesEn": [
      "Serve with fries or inside a crispy chicken sandwich."
    ],
    "visualPalette": [
      "#D97706",
      "#FBBF24",
      "#16A34A"
    ],
    "dishStyle": "kebab",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 61,
    "name": "خوراک جوجه‌چینی/مرغ و فلفل دلمه‌ای",
    "nameEn": "Stir-Fried Chicken & Bell Peppers",
    "category": "کباب و خوراک",
    "categoryEn": "Kebabs & Roasts",
    "mainIngredients": [
      "مرغ",
      "فلفل دلمه‌ای",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "قارچ",
      "هویج",
      "سیر",
      "برنج"
    ],
    "timeMinutes": 30,
    "prepMinutes": 10,
    "cookMinutes": 20,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 260,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 144,
      "protein": 17.6,
      "carbs": 7.2,
      "fat": 4.9,
      "fiber": 1.8
    },
    "ingredients": [
      {
        "name": "سینه مرغ نواری",
        "nameEn": "Sliced Chicken Breast",
        "amount": "280 گرم",
        "amountEn": "280g"
      },
      {
        "name": "فلفل دلمه‌ای",
        "nameEn": "Bell Peppers",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "2 حبه",
        "amountEn": "2 cloves"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "سینه مرغ را نواری برش بزنید و با نمک، فلفل سیاه، پاپریکا و کمی روغن مزه‌دار کنید.",
      "در تابه داغ با حرارت بالا مرغ را ۴ دقیقه تفت دهید تا طلایی شود و کنار بگذارید.",
      "پیاز، سیر و فلفل دلمه‌ای خلالی را ۳ دقیقه تفت دهید تا کمی نرم شوند اما تردی خود را حفظ کنند.",
      "مرغ را برگردانید، ۱ قاشق آبلیمو یا سس سویا بزنید و ۲ دقیقه دیگر تفت داده و داغ سرو کنید."
    ],
    "stepsEn": [
      "Slice chicken into strips and toss with salt, pepper, paprika, and oil.",
      "Stir-fry chicken over high heat for 4 minutes until browned; set aside.",
      "Quickly stir-fry sliced onion, garlic, and bell peppers for 3 minutes until crisp-tender.",
      "Return chicken, splash with lemon juice or soy sauce, toss 2 minutes, and serve hot."
    ],
    "chefNote": "حرارت بالا و زمان کوتاه باعث می‌شود سبزیجات خوش‌رنگ و ترد بمانند.",
    "chefNoteEn": "High heat and quick tossing keep peppers vibrant and crisp.",
    "economicTip": "بسیار رژیمی، پرپروتئین و آماده در ۲۰ دقیقه.",
    "economicTipEn": "Lean, high-protein, and ready in 20 minutes.",
    "substitutes": [
      "می‌توانید با قارچ و هویج خلالی حجم آن را بیشتر کنید."
    ],
    "substitutesEn": [
      "Bulk it up with sliced mushrooms and carrots."
    ],
    "visualPalette": [
      "#16A34A",
      "#EA580C",
      "#FACC15"
    ],
    "dishStyle": "skillet",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 62,
    "name": "کشک بادمجان اصیل",
    "nameEn": "Kashk-e Bademjan (Persian Eggplant & Whey Dip)",
    "category": "خوراک‌های سنتی",
    "categoryEn": "Traditional Persian",
    "mainIngredients": [
      "بادمجان",
      "کشک",
      "پیاز",
      "سیر"
    ],
    "optionalIngredients": [
      "گردو",
      "روغن",
      "نان",
      "سبزی"
    ],
    "timeMinutes": 50,
    "prepMinutes": 15,
    "cookMinutes": 35,
    "budgetLevel": "اقتصادی",
    "difficulty": "متوسط",
    "baseServings": 3,
    "servingWeightGrams": 240,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر پیاله پیش‌غذا (۱۱۰ گرم)",
      "labelEn": "Per Small Bowl (110g)",
      "grams": 110
    },
    "nutritionPer100g": {
      "calories": 152,
      "protein": 6.2,
      "carbs": 10.4,
      "fat": 9.8,
      "fiber": 3.9
    },
    "ingredients": [
      {
        "name": "بادمجان",
        "nameEn": "Eggplants",
        "amount": "4 عدد",
        "amountEn": "4 medium"
      },
      {
        "name": "کشک",
        "nameEn": "Kashk (Liquid Whey)",
        "amount": "0.5 پیمانه",
        "amountEn": "0.5 cup"
      },
      {
        "name": "پیاز",
        "nameEn": "Onions",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "3 حبه",
        "amountEn": "3 cloves"
      },
      {
        "name": "گردو",
        "nameEn": "Walnuts (optional)",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "بادمجان‌ها را پوست گرفته و کبابی یا کم‌روغن سرخ کنید تا کاملاً نرم شوند، سپس با گوشت‌کوب بکوبید.",
      "پیازداغ طلایی و سیرداغ درست کنید و نیمی از آن را همراه با نعنا داغ با بادمجان مخلوط کنید.",
      "کشک را با نصف استکان آب جوش رقیق کنید و ۲۰ دقیقه بجوشانید، سپس نیمی را با بادمجان مخلوط کرده و ۱۰ دقیقه روی حرارت کم بگذارید تا جا بیفتد.",
      "در ظرف بکشید و با بقیه کشک، پیازداغ، سیرداغ، نعنا داغ و گردو تزیین و با نان سنگک سرو کنید."
    ],
    "stepsEn": [
      "Peel and roast or pan-fry eggplants until very soft, then mash thoroughly.",
      "Prepare golden fried onions, fried garlic, and mint oil; mix half into the eggplant.",
      "Thin kashk with a splash of hot water, simmer, and fold half into the eggplant for 10 minutes.",
      "Plate and garnish with remaining kashk, crispy onions, garlic, mint oil, and crushed walnuts; serve with flatbread."
    ],
    "chefNote": "همیشه کشک را قبل از مصرف ۱۵ تا ۲۰ دقیقه بجوشانید.",
    "chefNoteEn": "Always simmer liquid kashk for 15–20 minutes before eating.",
    "economicTip": "یکی از محبوب‌ترین غذاهای سنتی گیاهی با هزینه اقتصادی.",
    "economicTipEn": "One of Iran’s most beloved vegetarian comfort dishes.",
    "substitutes": [
      "اگر گردو ندارید، با همان پیازداغ و نعنا داغ کاملاً مجلسی است."
    ],
    "substitutesEn": [
      "Equally festive without walnuts — mint oil and crispy onions shine on their own."
    ],
    "visualPalette": [
      "#F5F5F4",
      "#581C87",
      "#15803D"
    ],
    "dishStyle": "dip",
    "isVegetarian": true,
    "isStudentFriendly": false,
    "isKidFriendly": false
  },
  {
    "id": 63,
    "name": "میرزا قاسمی گیلانی",
    "nameEn": "Mirza Ghasemi (Smoky Eggplant & Tomato)",
    "category": "خوراک‌های سنتی",
    "categoryEn": "Traditional Persian",
    "mainIngredients": [
      "بادمجان",
      "گوجه",
      "سیر",
      "تخم‌مرغ"
    ],
    "optionalIngredients": [
      "رب",
      "روغن",
      "نان"
    ],
    "timeMinutes": 35,
    "prepMinutes": 10,
    "cookMinutes": 25,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 260,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر پیاله پیش‌غذا (۱۱۰ گرم)",
      "labelEn": "Per Small Bowl (110g)",
      "grams": 110
    },
    "nutritionPer100g": {
      "calories": 124,
      "protein": 6.1,
      "carbs": 8.8,
      "fat": 7.2,
      "fiber": 3.6
    },
    "ingredients": [
      {
        "name": "بادمجان",
        "nameEn": "Eggplants",
        "amount": "3 عدد بزرگ",
        "amountEn": "3 large"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomatoes",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "5 حبه",
        "amountEn": "5 cloves"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "بادمجان‌ها را روی شعله گاز یا ذغال کبابی کنید تا پوستش بسوزد و مغزش نرم شود، سپس پوست گرفته و کاملاً ساطوری کنید.",
      "سیر رنده‌شده را در روغن و زردچوبه ۱ دقیقه تفت دهید تا عطرش بلند شود (نسوزد).",
      "گوجه رنده‌شده و ۱ قاشق رب را اضافه کرده تفت دهید تا آبش کشیده شود.",
      "بادمجان کبابی را اضافه کنید و ۵ دقیقه تفت دهید، سپس تخم‌مرغ‌ها را بشکنید و هم بزنید تا بپزد و با نان یا کته سرو کنید."
    ],
    "stepsEn": [
      "Char eggplants directly over flame until skins blacken and flesh softens; peel and finely chop.",
      "Sauté grated garlic in oil with turmeric for 1 minute until fragrant (do not burn).",
      "Add grated tomatoes and 1 tbsp paste; cook down until thick.",
      "Fold in smoky eggplant for 5 minutes, then crack in eggs and stir gently until set; serve with bread or rice."
    ],
    "chefNote": "طعم اصیل میرزاقاسمی در دودی شدن بادمجان روی شعله مستقیم و سیر فراوان است.",
    "chefNoteEn": "Direct flame charring and generous garlic are the soul of authentic Mirza Ghasemi.",
    "economicTip": "بدون نیاز به روغن زیاد و بسیار ارزان و سالم.",
    "economicTipEn": "Needs very little oil and is ultra-affordable.",
    "substitutes": [
      "اگر گوجه کم دارید از ۲ قاشق رب استفاده کنید."
    ],
    "substitutesEn": [
      "Use 2 tbsp tomato paste if fresh tomatoes are limited."
    ],
    "visualPalette": [
      "#DC2626",
      "#7C2D12",
      "#FACC15"
    ],
    "dishStyle": "dip",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": false
  },
  {
    "id": 64,
    "name": "عدسی لعاب‌دار و مجلسی",
    "nameEn": "Adasi (Persian Spiced Lentil Stew)",
    "category": "آش و حبوبات",
    "categoryEn": "Soups, Ash & Legumes",
    "mainIngredients": [
      "عدس",
      "پیاز",
      "رب"
    ],
    "optionalIngredients": [
      "سیب‌زمینی",
      "روغن",
      "نان",
      "سیر"
    ],
    "timeMinutes": 50,
    "prepMinutes": 10,
    "cookMinutes": 40,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 300,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 118,
      "protein": 7.4,
      "carbs": 17.8,
      "fat": 2.2,
      "fiber": 5.4
    },
    "ingredients": [
      {
        "name": "عدس",
        "nameEn": "Lentils",
        "amount": "1.5 پیمانه",
        "amountEn": "1.5 cups"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potato",
        "amount": "1 عدد کوچک",
        "amountEn": "1 small"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "1.5 قاشق غذاخوری",
        "amountEn": "1.5 tbsp"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "عدس را بشویید و با ۴ لیوان آب روی حرارت بگذارید تا بپزد.",
      "پیاز نگینی را در روغن سرخ کنید، زردچوبه، فلفل سیاه و رب را اضافه کرده ۲ دقیقه تفت دهید.",
      "پیازداغ و سیب‌زمینی نگینی ریز را به عدس اضافه کنید تا لعاب بیندازد.",
      "در ۱۰ دقیقه آخر نمک، کمی پودر گلپر و در صورت تمایل آبلیمو بزنید و داغ با نان سرو کنید."
    ],
    "stepsEn": [
      "Simmer rinsed lentils in 4 cups water until tender.",
      "Sauté diced onion in oil with turmeric, black pepper, and tomato paste for 2 minutes.",
      "Add onion-paste mix and finely diced potato to the pot so the stew thickens naturally.",
      "Season with salt, a pinch of golpar (angelica powder), and lemon juice; serve hot with bread."
    ],
    "chefNote": "یک سیب‌زمینی کوچک رنده‌شده در عدسی لعاب آن را مثل عدسی‌های سنتی غلیظ می‌کند.",
    "chefNoteEn": "Grating one small potato into the pot gives Adasi a naturally velvety texture.",
    "economicTip": "ارزان‌ترین منبع پروتئین و آهن برای صبحانه یا شام.",
    "economicTipEn": "The most affordable high-iron, high-protein breakfast or dinner.",
    "substitutes": [
      "در نبود سیب‌زمینی، ۱ قاشق آرد تفت‌داده لعاب خوبی می‌دهد."
    ],
    "substitutesEn": [
      "Use 1 tbsp toasted flour if you have no potato."
    ],
    "visualPalette": [
      "#78350F",
      "#B45309",
      "#DC2626"
    ],
    "dishStyle": "soup",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 65,
    "name": "خوراک لوبیا چیتی قارچ‌دار",
    "nameEn": "Khorak-e Loobia (Pinto Bean & Mushroom Stew)",
    "category": "آش و حبوبات",
    "categoryEn": "Soups, Ash & Legumes",
    "mainIngredients": [
      "لوبیا",
      "پیاز",
      "رب"
    ],
    "optionalIngredients": [
      "قارچ",
      "سیب‌زمینی",
      "روغن",
      "نان"
    ],
    "timeMinutes": 75,
    "prepMinutes": 15,
    "cookMinutes": 60,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 300,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 126,
      "protein": 7.8,
      "carbs": 18.6,
      "fat": 2.4,
      "fiber": 5.8
    },
    "ingredients": [
      {
        "name": "لوبیا چیتی",
        "nameEn": "Pinto Beans",
        "amount": "1.5 پیمانه",
        "amountEn": "1.5 cups"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "قارچ",
        "nameEn": "Mushrooms (optional)",
        "amount": "150 گرم",
        "amountEn": "150g"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potato",
        "amount": "1 عدد کوچک",
        "amountEn": "1 small"
      }
    ],
    "steps": [
      "لوبیا چیتی خیس‌خورده از شب قبل را با ۴ لیوان آب بپزید تا کاملاً نرم شود.",
      "پیاز را سرخ کرده، زردچوبه و رب را خوب تفت دهید و همراه با سیب‌زمینی نگینی به لوبیا اضافه کنید.",
      "قارچ‌های ورقه‌شده را جداگانه با حرارت بالا تفت داده و در ۱۵ دقیقه آخر به خوراک اضافه کنید.",
      "نمک، فلفل، کمی آویشن و آبلیمو بزنید تا کاملاً غلیظ و جاافتاده شود."
    ],
    "stepsEn": [
      "Boil overnight-soaked pinto beans in 4 cups water until completely tender.",
      "Sauté onion, turmeric, and tomato paste; add with diced potato to the beans.",
      "Sear sliced mushrooms on high heat and stir in for the final 15 minutes.",
      "Season with salt, pepper, oregano, and lemon juice; simmer until thick and rich."
    ],
    "chefNote": "قارچ و کمی پودر آویشن خوراک لوبیا خانگی را از کنسروهای آماده بسیار خوشمزه‌تر می‌کند.",
    "chefNoteEn": "Sautéed mushrooms and oregano make homemade bean stew far tastier than canned versions.",
    "economicTip": "پخت لوبیا خشک در خانه تا ۷۰ درصد ارزان‌تر از خرید کنسرو است.",
    "economicTipEn": "Cooking dried beans at home saves up to 70% compared to canned beans.",
    "substitutes": [
      "بدون قارچ هم فقط با پیاز و سیب‌زمینی فوق‌العاده است."
    ],
    "substitutesEn": [
      "Skip mushrooms and rely on potato for thick, cozy texture."
    ],
    "visualPalette": [
      "#991B1B",
      "#7C2D12",
      "#EA580C"
    ],
    "dishStyle": "soup",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 66,
    "name": "آبگوشت سنتی (دیزی خانگی)",
    "nameEn": "Abgoosht / Dizi (Traditional Persian Lamb & Chickpea Stew)",
    "category": "خوراک‌های سنتی",
    "categoryEn": "Traditional Persian",
    "mainIngredients": [
      "نخود",
      "لوبیا",
      "سیب‌زمینی",
      "پیاز",
      "رب",
      "گوشت خورشتی"
    ],
    "optionalIngredients": [
      "گوجه",
      "نان",
      "سبزی"
    ],
    "timeMinutes": 130,
    "prepMinutes": 20,
    "cookMinutes": 110,
    "budgetLevel": "متوسط",
    "difficulty": "متوسط",
    "baseServings": 4,
    "servingWeightGrams": 420,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 164,
      "protein": 10.2,
      "carbs": 16.4,
      "fat": 6.4,
      "fiber": 4.4
    },
    "ingredients": [
      {
        "name": "گوشت خورشتی با استخوان",
        "nameEn": "Bone-in Lamb/Beef",
        "amount": "350 گرم",
        "amountEn": "350g"
      },
      {
        "name": "نخود",
        "nameEn": "Chickpeas",
        "amount": "0.5 پیمانه",
        "amountEn": "0.5 cup"
      },
      {
        "name": "لوبیا سفید",
        "nameEn": "White Beans",
        "amount": "0.5 پیمانه",
        "amountEn": "0.5 cup"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "نخود و لوبیا سفید خیس‌خورده را همراه گوشت، پیاز چهارقاچ، زردچوبه و ۵ لیوان آب روی حرارت ملایم ۲ ساعت بپزید.",
      "در ۴۵ دقیقه آخر سیب‌زمینی‌های پوست‌گرفته، گوجه، لیموعمانی و رب تفت‌داده را همراه با نمک و فلفل اضافه کنید.",
      "پس از جا افتادن، آب آبگوشت را جدا کرده و با نان سنگک تیلیت کنید.",
      "بقیه مواد (گوشت، حبوبات و سیب‌زمینی) را با گوشت‌کوب بکوبید و با سبزی خوردن و پیاز سرو کنید."
    ],
    "stepsEn": [
      "Simmer soaked chickpeas, white beans, bone-in meat, quartered onion, and turmeric in 5 cups water for 2 hours.",
      "In the final 45 minutes, add peeled potatoes, tomatoes, dried lime, sautéed tomato paste, salt, and pepper.",
      "Strain the rich broth to soak torn pieces of flatbread (Tilit).",
      "Mash the tender meat, beans, and potatoes together (Goosht-Koobideh) and serve with fresh herbs and pickles."
    ],
    "chefNote": "هرچه حرارت آبگوشت ملایم‌تر باشد، عصاره استخوان و حبوبات بهتر در آب آن حل می‌شود.",
    "chefNoteEn": "Slow, gentle simmering extracts maximum richness from the bones and legumes.",
    "economicTip": "یک غذای کامل دو مرحله‌ای که همه خانواده را کاملاً سیر می‌کند.",
    "economicTipEn": "A hearty two-course traditional meal that feeds the whole family.",
    "substitutes": [
      "در نسخه اقتصادی‌تر، سهم نخود و سیب‌زمینی را بیشتر کنید."
    ],
    "substitutesEn": [
      "Increase chickpeas and potatoes for a more budget-friendly pot."
    ],
    "visualPalette": [
      "#9A3412",
      "#B91C1C",
      "#F59E0B"
    ],
    "dishStyle": "soup",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 67,
    "name": "اشکنه پیازداغ و تخم‌مرغ",
    "nameEn": "Eshkeneh (Traditional Onion & Egg Broth)",
    "category": "آش و حبوبات",
    "categoryEn": "Soups, Ash & Legumes",
    "mainIngredients": [
      "پیاز",
      "تخم‌مرغ",
      "سیب‌زمینی",
      "روغن"
    ],
    "optionalIngredients": [
      "رب",
      "سبزی",
      "نان",
      "آرد"
    ],
    "timeMinutes": 35,
    "prepMinutes": 10,
    "cookMinutes": 25,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 310,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 112,
      "protein": 6.2,
      "carbs": 11.4,
      "fat": 4.8,
      "fiber": 1.8
    },
    "ingredients": [
      {
        "name": "پیاز",
        "nameEn": "Onions",
        "amount": "2 عدد بزرگ",
        "amountEn": "2 large"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potato",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "آرد",
        "nameEn": "Flour",
        "amount": "1 قاشق غذاخوری",
        "amountEn": "1 tbsp"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "پیاز خلالی را در روغن و زردچوبه سرخ کنید، سپس ۱ قاشق آرد و کمی شنبلیله خشک را ۱ دقیقه تفت دهید.",
      "سیب‌زمینی نگینی و ۳ لیوان آب جوش اضافه کنید و ۱۵ دقیقه بپزید تا سیب‌زمینی نرم شود.",
      "نمک، فلفل و ۱ قاشق آبغوره بزنید، سپس تخم‌مرغ‌ها را آرام داخل آب در حال جوش بشکنید و ۲ دقیقه هم نزنید تا بپزد.",
      "داغ با نان سنگک تیلیت شده سرو کنید."
    ],
    "stepsEn": [
      "Fry sliced onions in oil with turmeric, then toast 1 tbsp flour and a pinch of dried fenugreek for 1 minute.",
      "Add diced potato and 3 cups boiling water; simmer 15 minutes until tender.",
      "Season with salt, pepper, and sour grape juice; crack eggs gently into simmering broth and poach undisturbed.",
      "Serve piping hot ladled over torn flatbread."
    ],
    "chefNote": "پاشیدن کمی شنبلیله خشک عطر اصیل اشکنه مادربزرگ‌ها را زنده می‌کند.",
    "chefNoteEn": "A pinch of dried fenugreek brings out the nostalgic aroma of traditional Eshkeneh.",
    "economicTip": "یکی از ارزان‌ترین و گرم‌ترین غذاهای سنتی ایرانی.",
    "economicTipEn": "One of Iran’s most comforting, ultra-budget heritage dishes.",
    "substitutes": [
      "اگر آرد ندارید، چند تکه سیب‌زمینی را له کنید تا آب غذا لعاب بگیرد."
    ],
    "substitutesEn": [
      "Mash a few potato cubes into the broth if you have no flour."
    ],
    "visualPalette": [
      "#CA8A04",
      "#F59E0B",
      "#FEF08A"
    ],
    "dishStyle": "soup",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": false
  },
  {
    "id": 68,
    "name": "نخودآب سنتی و مقوی",
    "nameEn": "Nokhodab (Warm Chickpea Comfort Broth)",
    "category": "آش و حبوبات",
    "categoryEn": "Soups, Ash & Legumes",
    "mainIngredients": [
      "نخود",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "سیر",
      "نان",
      "سیب‌زمینی"
    ],
    "timeMinutes": 70,
    "prepMinutes": 10,
    "cookMinutes": 60,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 310,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 124,
      "protein": 6.8,
      "carbs": 18.9,
      "fat": 2.4,
      "fiber": 5.2
    },
    "ingredients": [
      {
        "name": "نخود",
        "nameEn": "Chickpeas",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic (optional)",
        "amount": "2 حبه",
        "amountEn": "2 cloves"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "1.5 قاشق غذاخوری",
        "amountEn": "1.5 tbsp"
      }
    ],
    "steps": [
      "نخود را ۲۴ ساعت خیس کنید و چند بار آبش را عوض کنید.",
      "نخود، پیاز نگینی، زردچوبه، زیره و ۴ لیوان آب را در قابلمه بریزید و روی حرارت ملایم بپزید تا نخودها کاملاً نرم و آب آن لعاب‌دار شود.",
      "در ۱۵ دقیقه آخر نمک، فلفل سیاه و کمی روغن زیتون یا پیازداغ اضافه کنید.",
      "داغ با آبلیمو تازه و نان سرو کنید."
    ],
    "stepsEn": [
      "Soak chickpeas for 24 hours, changing water a few times.",
      "Simmer chickpeas with diced onion, turmeric, cumin, and 4 cups water until very tender and brothy.",
      "Season with salt, black pepper, and a drizzle of oil in the final 15 minutes.",
      "Serve steaming hot with fresh lemon juice and bread."
    ],
    "chefNote": "عالی برای روزهای سرد و تقویت سیستم ایمنی بدن.",
    "chefNoteEn": "Restorative, warming, and ideal for cold days.",
    "economicTip": "فوق‌العاده ارزان، گیاهی و سرشار از فیبر و پروتئین.",
    "economicTipEn": "Ultra-affordable, vegan, and packed with protein and fiber.",
    "substitutes": [
      "کمی سیب‌زمینی نگینی به آن اضافه کنید تا غلیظ‌تر شود."
    ],
    "substitutesEn": [
      "Add a diced potato for an even heartier broth."
    ],
    "visualPalette": [
      "#D97706",
      "#F59E0B",
      "#FEF3C7"
    ],
    "dishStyle": "soup",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": false
  },
  {
    "id": 69,
    "name": "خوراک بادمجان و گوجه (یتیمچه)",
    "nameEn": "Yatimcheh (Persian Ratatouille / Eggplant Stew)",
    "category": "خوراک‌های سنتی",
    "categoryEn": "Traditional Persian",
    "mainIngredients": [
      "بادمجان",
      "گوجه",
      "پیاز",
      "سیب‌زمینی",
      "روغن"
    ],
    "optionalIngredients": [
      "رب",
      "سیر",
      "نان",
      "کدو"
    ],
    "timeMinutes": 50,
    "prepMinutes": 15,
    "cookMinutes": 35,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 280,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 108,
      "protein": 2.9,
      "carbs": 13.8,
      "fat": 4.9,
      "fiber": 4.1
    },
    "ingredients": [
      {
        "name": "بادمجان",
        "nameEn": "Eggplants",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomatoes",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "3 حبه",
        "amountEn": "3 cloves"
      }
    ],
    "steps": [
      "پیاز و سیر را در روغن تفت داده و زردچوبه و فلفل بزنید.",
      "بادمجان و سیب‌زمینی مکعبی را اضافه کرده ۵ دقیقه تفت دهید.",
      "گوجه‌های خردشده و ۱ قاشق رب را روی مواد بریزید، در قابلمه را ببندید و ۳۰ دقیقه با حرارت ملایم بپزید تا مواد با آب گوجه نرم و جاافتاده شوند.",
      "با نان سنگک و ماست یا سبزی سرو کنید."
    ],
    "stepsEn": [
      "Sauté onion and garlic in oil with turmeric and black pepper.",
      "Add cubed eggplant and potatoes; sauté for 5 minutes.",
      "Top with diced tomatoes and 1 tbsp paste, cover, and braise gently 30 minutes in the tomato juices.",
      "Serve warm with flatbread and plain yogurt."
    ],
    "chefNote": "در یتیمچه نیازی به سرخ کردن جداگانه بادمجان نیست؛ به همین دلیل بسیار سبک و کم‌روغن است.",
    "chefNoteEn": "No separate deep-frying needed — braising in tomato juice keeps it light and healthy.",
    "economicTip": "یک غذای کامل گیاهی با هزینه بسیار کم.",
    "economicTipEn": "A wholesome vegan stew on a shoestring budget.",
    "substitutes": [
      "می‌توانید کدو سبز هم به آن اضافه کنید."
    ],
    "substitutesEn": [
      "Add diced zucchini for extra veggies."
    ],
    "visualPalette": [
      "#B91C1C",
      "#581C87",
      "#EA580C"
    ],
    "dishStyle": "stew",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": false
  },
  {
    "id": 70,
    "name": "خوراک کدو سبز و گوجه رژیمی",
    "nameEn": "Braised Zucchini & Tomato Skillet",
    "category": "خوراک‌های سنتی",
    "categoryEn": "Traditional Persian",
    "mainIngredients": [
      "کدو",
      "گوجه",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "سیر",
      "رب",
      "ماست",
      "نان"
    ],
    "timeMinutes": 35,
    "prepMinutes": 10,
    "cookMinutes": 25,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 260,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 86,
      "protein": 2.6,
      "carbs": 9.8,
      "fat": 4.2,
      "fiber": 2.9
    },
    "ingredients": [
      {
        "name": "کدو سبز",
        "nameEn": "Zucchini",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomatoes",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "2 حبه",
        "amountEn": "2 cloves"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "پیاز و سیر را در روغن و زردچوبه تفت دهید.",
      "کدوهای حلقه‌ای را اضافه کرده ۵ دقیقه تفت دهید تا کمی طلایی شوند.",
      "گوجه خردشده، ۱ قاشق رب، نمک، فلفل و کمی آبغوره اضافه کرده و ۱۵ دقیقه با در بسته بپزید تا جا بیفتد."
    ],
    "stepsEn": [
      "Sauté onion and garlic in oil with turmeric.",
      "Add sliced zucchini rounds and sear 5 minutes until lightly golden.",
      "Add diced tomatoes, 1 tbsp paste, salt, pepper, and sour grape juice; simmer covered 15 minutes."
    ],
    "chefNote": "یکی از کم‌کالری‌ترین شام‌های خانگی ایرانی.",
    "chefNoteEn": "One of the lowest-calorie warm Persian dinners.",
    "economicTip": "بسیار ارزان و در ۳۰ دقیقه آماده است.",
    "economicTipEn": "Inexpensive and on the table in 30 minutes.",
    "substitutes": [
      "با یک قاشق ماست چکیده و نعنا خشک فوق‌العاده می‌شود."
    ],
    "substitutesEn": [
      "Top with a dollop of thick yogurt and dried mint."
    ],
    "visualPalette": [
      "#65A30D",
      "#DC2626",
      "#F59E0B"
    ],
    "dishStyle": "stew",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": false
  },
  {
    "id": 71,
    "name": "خوراک عدس و سیب‌زمینی سریع",
    "nameEn": "Quick Lentil & Potato Stew",
    "category": "آش و حبوبات",
    "categoryEn": "Soups, Ash & Legumes",
    "mainIngredients": [
      "عدس",
      "سیب‌زمینی",
      "پیاز",
      "رب",
      "روغن"
    ],
    "optionalIngredients": [
      "سیر",
      "نان"
    ],
    "timeMinutes": 45,
    "prepMinutes": 10,
    "cookMinutes": 35,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 300,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 122,
      "protein": 6.4,
      "carbs": 19.6,
      "fat": 2.1,
      "fiber": 4.9
    },
    "ingredients": [
      {
        "name": "عدس",
        "nameEn": "Lentils",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "2 عدد متوسط",
        "amountEn": "2 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "1.5 قاشق غذاخوری",
        "amountEn": "1.5 tbsp"
      }
    ],
    "steps": [
      "پیاز را تفت داده، زردچوبه و رب را سرخ کنید.",
      "عدس شسته‌شده و سیب‌زمینی مکعبی را با ۳ لیوان آب اضافه کنید.",
      "۳۰ دقیقه با حرارت ملایم بپزید تا عدس و سیب‌زمینی نرم شوند و خوراک غلیظ گردد.",
      "نمک، فلفل و آبلیمو بزنید و با نان سرو کنید."
    ],
    "stepsEn": [
      "Sauté onion, turmeric, and tomato paste in oil.",
      "Add rinsed lentils, cubed potatoes, and 3 cups water.",
      "Simmer gently for 30 minutes until tender and thick.",
      "Season with salt, pepper, and lemon juice; serve with bread."
    ],
    "chefNote": "سیب‌زمینی بیشتر حجم غذا را دو برابر می‌کند و طعم عدس را ملایم‌تر می‌سازد.",
    "chefNoteEn": "Extra potatoes double the yield and create a comforting, mild stew.",
    "economicTip": "ارزان، پُرحجم و مناسب شب‌های سرد.",
    "economicTipEn": "Filling, cozy, and super budget-friendly.",
    "substitutes": [
      "اگر رب ندارید، ۲ عدد گوجه خردشده جایگزین عالی است."
    ],
    "substitutesEn": [
      "Substitute tomato paste with 2 chopped tomatoes."
    ],
    "visualPalette": [
      "#92400E",
      "#EA580C",
      "#F59E0B"
    ],
    "dishStyle": "soup",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 72,
    "name": "آش رشته اصیل ایرانی",
    "nameEn": "Ash Reshteh (Persian Herb, Bean & Noodle Soup)",
    "category": "سوپ و آش",
    "categoryEn": "Soups & Ash",
    "mainIngredients": [
      "سبزی",
      "رشته",
      "نخود",
      "لوبیا",
      "عدس",
      "کشک",
      "پیاز"
    ],
    "optionalIngredients": [
      "سیر",
      "روغن"
    ],
    "timeMinutes": 100,
    "prepMinutes": 25,
    "cookMinutes": 75,
    "budgetLevel": "اقتصادی",
    "difficulty": "متوسط",
    "baseServings": 5,
    "servingWeightGrams": 360,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 134,
      "protein": 6.2,
      "carbs": 19.8,
      "fat": 3.4,
      "fiber": 4.8
    },
    "ingredients": [
      {
        "name": "سبزی آش",
        "nameEn": "Ash Herb Mix",
        "amount": "450 گرم",
        "amountEn": "450g"
      },
      {
        "name": "رشته آش",
        "nameEn": "Ash Noodles",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "نخود و لوبیا و عدس",
        "nameEn": "Chickpeas, Beans & Lentils",
        "amount": "1.5 پیمانه مخلوط",
        "amountEn": "1.5 cups mixed"
      },
      {
        "name": "کشک",
        "nameEn": "Kashk",
        "amount": "0.5 پیمانه",
        "amountEn": "0.5 cup"
      },
      {
        "name": "پیاز و سیر",
        "nameEn": "Onion & Garlic",
        "amount": "2 عدد پیاز + 4 حبه سیر",
        "amountEn": "2 onions + 4 cloves"
      }
    ],
    "steps": [
      "نخود و لوبیای خیس‌خورده را جداگانه بپزید و عدس را نیز نیم‌پز کنید.",
      "پیازداغ، سیرداغ و نعنا داغ آماده کرده و نیمی از پیازداغ را با ۵ لیوان آب در قابلمه بریزید.",
      "حبوبات پخته و سبزی آش خردشده را اضافه کرده ۳۰ دقیقه بپزید تا سبزی نرم شود.",
      "رشته آش را خرد کرده اضافه کنید و ۱۵ دقیقه مرتب هم بزنید تا ته نگیرد و آش کاملاً جا بیفتد.",
      "در کاسه بکشید و با کشک جوشیده، نعنا داغ، پیازداغ و سیرداغ تزیین کنید."
    ],
    "stepsEn": [
      "Cook soaked chickpeas and beans until tender, and parboil lentils separately.",
      "Prepare fried onions, garlic, and mint oil; place half the onions in a large pot with 5 cups water.",
      "Add cooked legumes and chopped herbs (spinach, parsley, cilantro, chives); simmer 30 minutes.",
      "Stir in Ash noodles and cook 15 minutes, stirring often so it thickens without sticking.",
      "Ladle into bowls and swirl with kashk, mint oil, crispy onions, and garlic."
    ],
    "chefNote": "رشته آش نمک زیادی دارد؛ بنابراین قبل از ریختن رشته به آش نمک نزنید.",
    "chefNoteEn": "Ash noodles are heavily salted, so taste only AFTER adding the noodles before salting.",
    "economicTip": "یک قابلمه آش رشته ۵ نفر را با هزینه بسیار کم سیر می‌کند.",
    "economicTipEn": "One pot feeds 5 generously on a modest budget.",
    "substitutes": [
      "اگر کشک ندارید، با ماست چکیده یا کمی سرکه هم سرو می‌شود."
    ],
    "substitutesEn": [
      "Top with thick yogurt if you do not have kashk."
    ],
    "visualPalette": [
      "#14532D",
      "#F5F5F4",
      "#D97706"
    ],
    "dishStyle": "soup",
    "isVegetarian": true,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 73,
    "name": "آش جو مقوی",
    "nameEn": "Ash-e Jow (Persian Barley & Herb Soup)",
    "category": "سوپ و آش",
    "categoryEn": "Soups & Ash",
    "mainIngredients": [
      "جو",
      "سبزی",
      "نخود",
      "عدس",
      "پیاز"
    ],
    "optionalIngredients": [
      "کشک",
      "سیر",
      "روغن"
    ],
    "timeMinutes": 90,
    "prepMinutes": 20,
    "cookMinutes": 70,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 4,
    "servingWeightGrams": 340,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 118,
      "protein": 5.4,
      "carbs": 18.6,
      "fat": 2.4,
      "fiber": 4.9
    },
    "ingredients": [
      {
        "name": "جو پوست‌کنده",
        "nameEn": "Pearl Barley",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      },
      {
        "name": "نخود و عدس",
        "nameEn": "Chickpeas & Lentils",
        "amount": "1 پیمانه مخلوط",
        "amountEn": "1 cup mixed"
      },
      {
        "name": "سبزی آش",
        "nameEn": "Fresh Herbs",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "کشک",
        "nameEn": "Kashk",
        "amount": "0.5 پیمانه",
        "amountEn": "0.5 cup"
      }
    ],
    "steps": [
      "جو و نخود خیس‌خورده را با ۵ لیوان آب و کمی زردچوبه ۴۵ دقیقه بپزید تا جو لعاب بیندازد.",
      "عدس و سبزی خردشده را اضافه کرده ۲۵ دقیقه دیگر بپزید.",
      "نیمی از پیازداغ و سیرداغ را داخل آش بریزید و نمک و فلفل آن را تنظیم کنید.",
      "با کشک و نعنا داغ تزیین و گرم سرو کنید."
    ],
    "stepsEn": [
      "Simmer soaked barley and chickpeas in 5 cups water with turmeric for 45 minutes until creamy.",
      "Add lentils and chopped herbs; simmer 25 more minutes.",
      "Stir in half the fried onions and garlic; season with salt and pepper.",
      "Serve warm garnished with kashk and mint oil."
    ],
    "chefNote": "استفاده از جو پرک زمان پخت را به نصف کاهش می‌دهد.",
    "chefNoteEn": "Rolled barley cuts total simmering time in half.",
    "economicTip": "فوق‌العاده پرفیبر، سیرکننده و بسیار اقتصادی.",
    "economicTipEn": "High-fiber, filling, and very economical.",
    "substitutes": [
      "با آب مرغ هم طعم بسیار غنی‌تری می‌گیرد."
    ],
    "substitutesEn": [
      "Simmer with chicken stock for extra richness."
    ],
    "visualPalette": [
      "#3F6212",
      "#FEF3C7",
      "#92400E"
    ],
    "dishStyle": "soup",
    "isVegetarian": true,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 74,
    "name": "سوپ جو قرمز رستورانی",
    "nameEn": "Persian Red Barley Soup (Soup-e Jow)",
    "category": "سوپ و آش",
    "categoryEn": "Soups & Ash",
    "mainIngredients": [
      "جو",
      "هویج",
      "پیاز",
      "رب"
    ],
    "optionalIngredients": [
      "مرغ",
      "سیب‌زمینی",
      "سبزی",
      "کره"
    ],
    "timeMinutes": 55,
    "prepMinutes": 10,
    "cookMinutes": 45,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 4,
    "servingWeightGrams": 300,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 98,
      "protein": 4.2,
      "carbs": 16.4,
      "fat": 1.9,
      "fiber": 3.4
    },
    "ingredients": [
      {
        "name": "جو پرک",
        "nameEn": "Rolled Barley",
        "amount": "0.75 پیمانه",
        "amountEn": "0.75 cup"
      },
      {
        "name": "هویج",
        "nameEn": "Carrots",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "سبزی جعفری",
        "nameEn": "Parsley",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "جو پرک شسته‌شده را با ۴ لیوان آب (یا آب مرغ)، پیاز و هویج رنده‌شده روی حرارت بگذارید تا ۳۰ دقیقه بپزد و لعاب بیندازد.",
      "رب را در کمی کره تفت دهید و همراه نمک و فلفل سیاه به سوپ اضافه کنید.",
      "در ۱۰ دقیقه آخر جعفری خردشده و کمی آبلیمو اضافه کنید و داغ سرو نمایید."
    ],
    "stepsEn": [
      "Simmer rinsed rolled barley with 4 cups water (or stock), diced onion, and grated carrots for 30 minutes.",
      "Sauté tomato paste in butter and stir into the soup with salt and black pepper.",
      "Add chopped parsley and lemon juice in the final 10 minutes; serve steaming hot."
    ],
    "chefNote": "جو پرک بدون نیاز به خیساندن در ۳۰ دقیقه لعاب رستورانی به سوپ می‌دهد.",
    "chefNoteEn": "Rolled barley needs no soaking and creates a silky restaurant soup in 30 minutes.",
    "economicTip": "ارزان، سالم و عالی برای پیش‌غذا یا شام سبک.",
    "economicTipEn": "Affordable, wholesome, and perfect for light dinners.",
    "substitutes": [
      "افزودن ۱ عدد سیب‌زمینی نگینی یا کمی مرغ ریش‌ریش آن را به یک وعده کامل تبدیل می‌کند."
    ],
    "substitutesEn": [
      "Add shredded chicken or diced potato to make it a full main course."
    ],
    "visualPalette": [
      "#DC2626",
      "#EA580C",
      "#16A34A"
    ],
    "dishStyle": "soup",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 75,
    "name": "سوپ جو سفید (سوپ شیر و قارچ)",
    "nameEn": "Creamy Milk, Barley & Mushroom Soup",
    "category": "سوپ و آش",
    "categoryEn": "Soups & Ash",
    "mainIngredients": [
      "جو",
      "شیر",
      "قارچ",
      "هویج",
      "کره"
    ],
    "optionalIngredients": [
      "مرغ",
      "سبزی",
      "پیاز",
      "ذرت"
    ],
    "timeMinutes": 55,
    "prepMinutes": 10,
    "cookMinutes": 45,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 4,
    "servingWeightGrams": 300,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 112,
      "protein": 5.6,
      "carbs": 13.8,
      "fat": 3.9,
      "fiber": 2.4
    },
    "ingredients": [
      {
        "name": "جو پرک",
        "nameEn": "Rolled Barley",
        "amount": "0.75 پیمانه",
        "amountEn": "0.75 cup"
      },
      {
        "name": "شیر",
        "nameEn": "Milk",
        "amount": "1.5 پیمانه",
        "amountEn": "1.5 cups"
      },
      {
        "name": "قارچ",
        "nameEn": "Mushrooms",
        "amount": "150 گرم",
        "amountEn": "150g"
      },
      {
        "name": "هویج",
        "nameEn": "Carrot",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "20 گرم",
        "amountEn": "20g"
      }
    ],
    "steps": [
      "جو پرک را با پیاز، هویج نگینی و ۳.۵ لیوان آب ۳۰ دقیقه بپزید تا نرم و لعاب‌دار شود.",
      "قارچ ورقه‌شده را با کره و چند قطره آبلیمو جداگانه تفت دهید و به سوپ اضافه کنید.",
      "حرارت را بسیار کم کنید و شیر هم‌دمای محیط را آرام اضافه کرده و ۱۰ دقیقه بدون جوشیدن شدید بپزید.",
      "نمک، فلفل سفید یا سیاه و جعفری خردشده اضافه کنید و سرو نمایید."
    ],
    "stepsEn": [
      "Simmer rolled barley, onion, and diced carrot in 3.5 cups water for 30 minutes.",
      "Sauté sliced mushrooms in butter with a few drops of lemon juice and add to the pot.",
      "Lower heat, slowly stir in room-temperature milk, and warm gently for 10 minutes without boiling hard.",
      "Season with salt, pepper, and chopped parsley."
    ],
    "chefNote": "هم‌دما بودن شیر با محیط و حرارت کم مانع بریدن شیر در سوپ می‌شود.",
    "chefNoteEn": "Room-temperature milk added over gentle heat guarantees a smooth, uncurdled soup.",
    "economicTip": "بدون نیاز به خامه گران، کاملاً غلیظ و مجلسی می‌شود.",
    "economicTipEn": "Rich and creamy without needing expensive heavy cream.",
    "substitutes": [
      "می‌توانید ذرت یا مرغ ریش‌ریش هم اضافه کنید."
    ],
    "substitutesEn": [
      "Toss in sweet corn or shredded chicken for extra heartiness."
    ],
    "visualPalette": [
      "#FEF9C3",
      "#E7E5E4",
      "#16A34A"
    ],
    "dishStyle": "soup",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 76,
    "name": "سوپ مرغ و ورمیشل (سوپ سرماخوردگی)",
    "nameEn": "Classic Persian Chicken & Vermicelli Soup",
    "category": "سوپ و آش",
    "categoryEn": "Soups & Ash",
    "mainIngredients": [
      "مرغ",
      "هویج",
      "پیاز",
      "رشته"
    ],
    "optionalIngredients": [
      "سیب‌زمینی",
      "رب",
      "سبزی",
      "گوجه"
    ],
    "timeMinutes": 50,
    "prepMinutes": 10,
    "cookMinutes": 40,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 4,
    "servingWeightGrams": 310,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 94,
      "protein": 7.8,
      "carbs": 10.6,
      "fat": 2.2,
      "fiber": 1.8
    },
    "ingredients": [
      {
        "name": "مرغ",
        "nameEn": "Chicken",
        "amount": "200 گرم",
        "amountEn": "200g"
      },
      {
        "name": "هویج",
        "nameEn": "Carrots",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "رشته ورمیشل",
        "nameEn": "Vermicelli",
        "amount": "0.5 پیمانه",
        "amountEn": "0.5 cup"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potato",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      }
    ],
    "steps": [
      "مرغ را با پیاز، زردچوبه و ۴ لیوان آب ۲۵ دقیقه بپزید، سپس ریش‌ریش کرده به قابلمه برگردانید.",
      "هویج و سیب‌زمینی نگینی را اضافه کنید و ۱۵ دقیقه بپزید.",
      "رب تفت‌داده، رشته ورمیشل، جعفری خردشده، نمک و فلفل را در ۱۰ دقیقه آخر اضافه کنید و با آبلیمو سرو نمایید."
    ],
    "stepsEn": [
      "Poach chicken with onion, turmeric, and 4 cups water for 25 minutes; shred and return to pot.",
      "Add diced carrots and potato; simmer 15 minutes until tender.",
      "Stir in sautéed tomato paste, vermicelli, parsley, salt, and pepper for the final 10 minutes; serve with lemon."
    ],
    "chefNote": "بهترین سوپ مقوی برای کودکان و روزهای سرد سال.",
    "chefNoteEn": "The ultimate comforting recovery soup for kids and chilly evenings.",
    "economicTip": "بال یا گردن مرغ عصاره بسیار غلیظ و ارزانی برای این سوپ می‌سازد.",
    "economicTipEn": "Chicken wings or drumsticks make a rich, inexpensive broth.",
    "substitutes": [
      "در نبود ورمیشل از ۲ قاشق برنج استفاده کنید."
    ],
    "substitutesEn": [
      "Use 2 tbsp rice if you do not have vermicelli."
    ],
    "visualPalette": [
      "#F59E0B",
      "#DC2626",
      "#16A34A"
    ],
    "dishStyle": "soup",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 77,
    "name": "سوپ عدس قرمز ترکیه‌ای/ایرانی",
    "nameEn": "Velvety Spiced Red Lentil Soup",
    "category": "سوپ و آش",
    "categoryEn": "Soups & Ash",
    "mainIngredients": [
      "عدس",
      "هویج",
      "پیاز",
      "سیب‌زمینی",
      "روغن"
    ],
    "optionalIngredients": [
      "کره",
      "رب",
      "نان"
    ],
    "timeMinutes": 40,
    "prepMinutes": 10,
    "cookMinutes": 30,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 4,
    "servingWeightGrams": 290,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 106,
      "protein": 5.8,
      "carbs": 16.4,
      "fat": 2.1,
      "fiber": 4.2
    },
    "ingredients": [
      {
        "name": "عدس (دال عدس یا سبز)",
        "nameEn": "Lentils",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      },
      {
        "name": "هویج",
        "nameEn": "Carrot",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potato",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "15 گرم",
        "amountEn": "15g"
      }
    ],
    "steps": [
      "پیاز، هویج و سیب‌زمینی خردشده را ۳ دقیقه در روغن و زردچوبه تفت دهید.",
      "عدس شسته‌شده و ۴.۵ لیوان آب اضافه کرده ۲۵ دقیقه بپزید تا همه مواد کاملاً نرم شوند.",
      "سوپ را با گوشت‌کوب برقی یا دستی پوره کنید تا کاملاً مخملی شود.",
      "روی آن کره ذوب‌شده با کمی نعنا خشک و پاپریکا بریزید و با لیمو تازه سرو کنید."
    ],
    "stepsEn": [
      "Sauté chopped onion, carrot, and potato in oil with turmeric for 3 minutes.",
      "Add rinsed lentils and 4.5 cups water; simmer 25 minutes until very soft.",
      "Blend or mash until silky smooth.",
      "Drizzle with melted butter infused with dried mint and paprika; serve with lemon."
    ],
    "chefNote": "در ۳۰ دقیقه یک سوپ رستورانی بسیار شیک و مقوی آماده می‌شود.",
    "chefNoteEn": "A velvety restaurant-grade soup ready in just 30 minutes.",
    "economicTip": "فوق‌العاده ارزان، گیاهی و سیرکننده.",
    "economicTipEn": "Ultra-affordable, plant-based, and deeply comforting.",
    "substitutes": [
      "با نان تست‌شده یا نان برشته سرو کنید."
    ],
    "substitutesEn": [
      "Serve with toasted bread croutons."
    ],
    "visualPalette": [
      "#EA580C",
      "#F59E0B",
      "#FEF3C7"
    ],
    "dishStyle": "soup",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 78,
    "name": "ماکارونی ایرانی با ته‌دیگ سیب‌زمینی",
    "nameEn": "Persian Makaroni (Spiced Spaghetti with Tahdig)",
    "category": "پاستا و ماکارونی",
    "categoryEn": "Pasta & Noodles",
    "mainIngredients": [
      "ماکارونی",
      "رب",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "گوشت چرخ‌کرده",
      "سیب‌زمینی",
      "قارچ",
      "فلفل دلمه‌ای",
      "ذرت"
    ],
    "timeMinutes": 55,
    "prepMinutes": 15,
    "cookMinutes": 40,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 4,
    "servingWeightGrams": 350,
    "customUnit": {
      "id": "plate",
      "labelFa": "هر بشقاب متوسط (۲۶۰ گرم)",
      "labelEn": "Per Plate (260g)",
      "grams": 260
    },
    "nutritionPer100g": {
      "calories": 188,
      "protein": 7.9,
      "carbs": 27.6,
      "fat": 5.1,
      "fiber": 2.4
    },
    "ingredients": [
      {
        "name": "ماکارونی",
        "nameEn": "Spaghetti",
        "amount": "400 گرم",
        "amountEn": "400g"
      },
      {
        "name": "گوشت چرخ‌کرده",
        "nameEn": "Ground Beef",
        "amount": "180 گرم",
        "amountEn": "180g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "2.5 قاشق غذاخوری",
        "amountEn": "2.5 tbsp"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potato for Tahdig",
        "amount": "1 عدد بزرگ",
        "amountEn": "1 large"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "4 قاشق غذاخوری",
        "amountEn": "4 tbsp"
      }
    ],
    "steps": [
      "پیاز نگینی را تفت داده، گوشت چرخ‌کرده (یا سویا و قارچ)، زردچوبه، آویشن و فلفل دلمه‌ای را سرخ کنید.",
      "رب را خوب تفت دهید و با نصف لیوان آب بگذارید ۱۰ دقیقه سس غلیظ شود.",
      "ماکارونی را در آب جوش و نمک ۸ دقیقه بپزید و آبکش کنید (کمی زنده بردارید).",
      "کف قابلمه روغن و زردچوبه بریزید، سیب‌زمینی حلقه‌ای بچینید و ماکارونی و سس را لایه‌لایه بریزید و ۳۰ دقیقه دم بگذارید."
    ],
    "stepsEn": [
      "Sauté onion, brown ground beef (or mushrooms/soy) with turmeric, oregano, and diced bell pepper.",
      "Bloom tomato paste thoroughly, add 1/2 cup water, and simmer 10 minutes.",
      "Boil spaghetti in salted water for 8 minutes (al dente) and drain.",
      "Line an oiled pot with sliced potatoes, layer pasta and sauce alternately, and steam covered 30 minutes for golden tahdig."
    ],
    "chefNote": "آبکش کردن ماکارونی ۱ دقیقه زودتر از زمان روی بسته، مانع شفته شدن آن هنگام دم کشیدن می‌شود.",
    "chefNoteEn": "Draining pasta 1 minute before package al-dente time ensures springy strands after steaming.",
    "economicTip": "ترکیب قارچ و سویا به جای گوشت هزینه ماکارونی را نصف می‌کند.",
    "economicTipEn": "Swapping beef for mushrooms and soy cuts the cost in half.",
    "substitutes": [
      "بدون گوشت هم با قارچ، ذرت و فلفل دلمه‌ای بی‌نظیر است."
    ],
    "substitutesEn": [
      "Make it vegetarian with mushrooms, sweet corn, and bell pepper."
    ],
    "visualPalette": [
      "#DC2626",
      "#F59E0B",
      "#FDE047"
    ],
    "dishStyle": "pasta",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 79,
    "name": "پاستا پنه با سس رب و سیر (آرابیاتا فوری)",
    "nameEn": "Quick Garlic Tomato Pasta",
    "category": "پاستا و ماکارونی",
    "categoryEn": "Pasta & Noodles",
    "mainIngredients": [
      "ماکارونی",
      "رب",
      "سیر",
      "روغن"
    ],
    "optionalIngredients": [
      "پنیر",
      "کره",
      "قارچ",
      "گوجه"
    ],
    "timeMinutes": 25,
    "prepMinutes": 5,
    "cookMinutes": 20,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 310,
    "customUnit": {
      "id": "plate",
      "labelFa": "هر بشقاب متوسط (۲۶۰ گرم)",
      "labelEn": "Per Plate (260g)",
      "grams": 260
    },
    "nutritionPer100g": {
      "calories": 176,
      "protein": 5.6,
      "carbs": 29.4,
      "fat": 3.9,
      "fiber": 2.2
    },
    "ingredients": [
      {
        "name": "پاستا یا ماکارونی",
        "nameEn": "Pasta",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "3 حبه",
        "amountEn": "3 cloves"
      },
      {
        "name": "روغن",
        "nameEn": "Oil",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "پاستا را در آب جوش و نمک بپزید و قبل از آبکش، نصف لیوان از آب نشاسته‌دار آن را نگه دارید.",
      "سیر خردشده را ۱ دقیقه در روغن تفت دهید، سپس رب، آویشن و فلفل قرمز را ۲ دقیقه سرخ کنید.",
      "آب پاستا را کم‌کم به سس اضافه کنید تا غلیظ و براق شود.",
      "پاستای آبکش‌شده را داخل سس بچرخانید و با پنیر رنده‌شده یا کره سرو کنید."
    ],
    "stepsEn": [
      "Boil pasta in salted water, reserving 1/2 cup starchy pasta water before draining.",
      "Sauté minced garlic 1 minute in oil, then bloom tomato paste, oregano, and chili flakes.",
      "Whisk in reserved pasta water to create a glossy, velvety sauce.",
      "Toss drained pasta in the sauce and finish with butter or grated cheese."
    ],
    "chefNote": "آب پخت پاستا راز چسبیدن سس به تک‌تک دانه‌های ماکارونی است.",
    "chefNoteEn": "Starchy pasta water is the chef’s secret to a glossy sauce that clings to every bite.",
    "economicTip": "در ۲۰ دقیقه با حداقل مواد آماده می‌شود.",
    "economicTipEn": "Ready in 20 minutes with minimal pantry staples.",
    "substitutes": [
      "می‌توانید قارچ تفت‌داده هم به سس اضافه کنید."
    ],
    "substitutesEn": [
      "Toss in seared mushrooms for extra heartiness."
    ],
    "visualPalette": [
      "#DC2626",
      "#F59E0B",
      "#16A34A"
    ],
    "dishStyle": "pasta",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 80,
    "name": "پاستا آلفردو خانگی با شیر و مرغ",
    "nameEn": "Homemade Chicken Alfredo Pasta (Milk-Based)",
    "category": "پاستا و ماکارونی",
    "categoryEn": "Pasta & Noodles",
    "mainIngredients": [
      "ماکارونی",
      "مرغ",
      "شیر",
      "قارچ",
      "کره",
      "آرد"
    ],
    "optionalIngredients": [
      "سیر",
      "پنیر",
      "سبزی"
    ],
    "timeMinutes": 35,
    "prepMinutes": 10,
    "cookMinutes": 25,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 330,
    "customUnit": {
      "id": "plate",
      "labelFa": "هر بشقاب متوسط (۲۶۰ گرم)",
      "labelEn": "Per Plate (260g)",
      "grams": 260
    },
    "nutritionPer100g": {
      "calories": 194,
      "protein": 12.6,
      "carbs": 21.8,
      "fat": 6.2,
      "fiber": 1.6
    },
    "ingredients": [
      {
        "name": "پاستا",
        "nameEn": "Pasta",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "مرغ",
        "nameEn": "Chicken Breast",
        "amount": "220 گرم",
        "amountEn": "220g"
      },
      {
        "name": "قارچ",
        "nameEn": "Mushrooms",
        "amount": "150 گرم",
        "amountEn": "150g"
      },
      {
        "name": "شیر",
        "nameEn": "Milk",
        "amount": "1.5 پیمانه",
        "amountEn": "1.5 cups"
      },
      {
        "name": "کره و آرد",
        "nameEn": "Butter & Flour",
        "amount": "20 گرم کره + 1 قاشق آرد",
        "amountEn": "20g butter + 1 tbsp flour"
      }
    ],
    "steps": [
      "پاستا را در آب جوش و نمک بپزید و آبکش کنید.",
      "تکه‌های مرغ و قارچ را جداگانه با سیر، نمک و فلفل در تابه سرخ کنید.",
      "در همان تابه کره را آب کرده، ۱ قاشق آرد را ۱ دقیقه تفت دهید، سپس شیر را کم‌کم اضافه کرده هم بزنید تا سس غلیظ شود.",
      "پنیر (در صورت تمایل)، مرغ، قارچ و پاستا را داخل سس مخلوط کنید و با جعفری و فلفل سیاه سرو کنید."
    ],
    "stepsEn": [
      "Boil pasta in salted water until al dente and drain.",
      "Sear sliced chicken and mushrooms with garlic, salt, and pepper; set aside.",
      "Melt butter, whisk 1 tbsp flour for 1 minute, then slowly whisk in milk until velvety thick.",
      "Fold in optional cheese, chicken, mushrooms, and pasta; garnish with parsley and black pepper."
    ],
    "chefNote": "سس سفید پایه شیر و آرد هم سبک‌تر از خامه است و هم هزینه آن بسیار کمتر است.",
    "chefNoteEn": "A light milk-based roux is healthier and far cheaper than heavy cream.",
    "economicTip": "یک پاستای رستورانی کامل در خانه با یک‌سوم قیمت بیرون.",
    "economicTipEn": "Restaurant-quality Alfredo at one-third the takeout price.",
    "substitutes": [
      "نسخه گیاهی فقط با قارچ و اسفناج هم فوق‌العاده است."
    ],
    "substitutesEn": [
      "Make it vegetarian with mushrooms and wilted spinach."
    ],
    "visualPalette": [
      "#FEF9C3",
      "#D6D3D1",
      "#16A34A"
    ],
    "dishStyle": "pasta",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 81,
    "name": "ماکارونی تن ماهی سریع",
    "nameEn": "Quick Tuna & Tomato Pasta",
    "category": "پاستا و ماکارونی",
    "categoryEn": "Pasta & Noodles",
    "mainIngredients": [
      "ماکارونی",
      "تن ماهی",
      "رب",
      "سیر"
    ],
    "optionalIngredients": [
      "ذرت",
      "پیاز",
      "روغن"
    ],
    "timeMinutes": 30,
    "prepMinutes": 5,
    "cookMinutes": 25,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 320,
    "customUnit": {
      "id": "plate",
      "labelFa": "هر بشقاب متوسط (۲۶۰ گرم)",
      "labelEn": "Per Plate (260g)",
      "grams": 260
    },
    "nutritionPer100g": {
      "calories": 186,
      "protein": 11.8,
      "carbs": 25.4,
      "fat": 4.1,
      "fiber": 2.0
    },
    "ingredients": [
      {
        "name": "ماکارونی",
        "nameEn": "Pasta",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "تن ماهی",
        "nameEn": "Canned Tuna",
        "amount": "1 قوطی",
        "amountEn": "1 can"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "1.5 قاشق غذاخوری",
        "amountEn": "1.5 tbsp"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "2 حبه",
        "amountEn": "2 cloves"
      }
    ],
    "steps": [
      "تن ماهی را ۲۰ دقیقه بجوشانید و پاستا را آبکش کنید.",
      "سیر و رب را در کمی روغن تفت دهید، نصف استکان آب پاستا و آویشن اضافه کنید.",
      "تن ماهی (و در صورت تمایل ذرت) را به سس اضافه کرده و پاستا را با آن مخلوط کنید."
    ],
    "stepsEn": [
      "Simmer the tuna can for 20 minutes and boil pasta until al dente.",
      "Sauté garlic and tomato paste, adding 1/4 cup pasta water and oregano.",
      "Fold in drained tuna, optional sweet corn, and pasta; toss and serve hot."
    ],
    "chefNote": "یک غذای پرپروتئین و بسیار سریع برای بعد از تمرین یا روزهای شلوغ.",
    "chefNoteEn": "Fast, high-protein pasta ideal after workouts or long workdays.",
    "economicTip": "بسیار سیرکننده و بدون دردسر.",
    "economicTipEn": "Hearty and fuss-free.",
    "substitutes": [
      "کمی آبلیمو تازه در لحظه سرو عطر آن را دوچندان می‌کند."
    ],
    "substitutesEn": [
      "Finish with a squeeze of fresh lemon."
    ],
    "visualPalette": [
      "#DC2626",
      "#0D9488",
      "#FACC15"
    ],
    "dishStyle": "pasta",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 82,
    "name": "سالاد الویه خانگی مجلسی",
    "nameEn": "Salad Olivieh (Persian Chicken Potato Salad)",
    "category": "سرد و ساندویچ",
    "categoryEn": "Salads & Sandwiches",
    "mainIngredients": [
      "سیب‌زمینی",
      "تخم‌مرغ",
      "مرغ",
      "خیار"
    ],
    "optionalIngredients": [
      "هویج",
      "ذرت",
      "نان",
      "ماست",
      "کالباس"
    ],
    "timeMinutes": 50,
    "prepMinutes": 20,
    "cookMinutes": 30,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 4,
    "servingWeightGrams": 240,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر پیاله سالاد (۱۶۰ گرم)",
      "labelEn": "Per Salad Bowl (160g)",
      "grams": 160
    },
    "nutritionPer100g": {
      "calories": 182,
      "protein": 9.4,
      "carbs": 15.6,
      "fat": 9.2,
      "fiber": 2.2
    },
    "ingredients": [
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "3 عدد متوسط",
        "amountEn": "3 medium"
      },
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "3 عدد",
        "amountEn": "3 eggs"
      },
      {
        "name": "سینه مرغ پخته",
        "nameEn": "Cooked Chicken",
        "amount": "180 گرم",
        "amountEn": "180g"
      },
      {
        "name": "خیارشور",
        "nameEn": "Pickles",
        "amount": "4 عدد",
        "amountEn": "4 pickles"
      },
      {
        "name": "هویج پخته",
        "nameEn": "Boiled Carrot",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "ماست چکیده",
        "nameEn": "Thick Yogurt (for sauce)",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "سیب‌زمینی، تخم‌مرغ و هویج را آب‌پز کرده و پس از خنک شدن ریز رنده یا نگینی کنید.",
      "مرغ پخته را ریش‌ریش و خیارشورها را ریز خرد کنید.",
      "سس را با ترکیب نصف مایونز و نصف ماست چکیده، کمی آبلیمو، نمک و فلفل سیاه آماده کنید.",
      "تمام مواد را به آرامی مخلوط کرده و حداقل ۱ ساعت در یخچال استراحت دهید تا طعم‌ها به خورد هم بروند."
    ],
    "stepsEn": [
      "Boil potatoes, eggs, and carrot; cool completely and grate or finely dice.",
      "Shred cooked chicken and finely dice pickles.",
      "Whisk a lighter dressing using half mayo, half thick yogurt, lemon juice, salt, and black pepper.",
      "Fold everything gently together and chill for at least 1 hour before serving with bread."
    ],
    "chefNote": "استفاده از نصف ماست چکیده به جای سس مایونز کامل هم کالری را کم می‌کند هم الویه را سبک‌تر و خوش‌طعم‌تر می‌سازد.",
    "chefNoteEn": "Replacing half the mayo with thick yogurt cuts calories and makes Olivieh noticeably fresher.",
    "economicTip": "یک کاسه الویه برای ۲ وعده یا پیک‌نیک و ساندویچ مدرسه عالی است.",
    "economicTipEn": "Makes generous sandwiches for picnics, work, or school lunches.",
    "substitutes": [
      "به جای مرغ می‌توان از کالباس یا نسخه گیاهی با ذرت و نخودفرنگی استفاده کنید."
    ],
    "substitutesEn": [
      "Swap chicken for deli meat or keep it vegetarian with extra eggs and sweet corn."
    ],
    "visualPalette": [
      "#FEF9C3",
      "#F59E0B",
      "#16A34A"
    ],
    "dishStyle": "salad",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 83,
    "name": "سالاد ماکارونی خنک",
    "nameEn": "Creamy Pasta & Corn Salad",
    "category": "سرد و ساندویچ",
    "categoryEn": "Salads & Sandwiches",
    "mainIngredients": [
      "ماکارونی",
      "خیار",
      "ذرت"
    ],
    "optionalIngredients": [
      "کالباس",
      "مرغ",
      "هویج",
      "ماست",
      "فلفل دلمه‌ای"
    ],
    "timeMinutes": 25,
    "prepMinutes": 10,
    "cookMinutes": 15,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 4,
    "servingWeightGrams": 230,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر پیاله سالاد (۱۶۰ گرم)",
      "labelEn": "Per Salad Bowl (160g)",
      "grams": 160
    },
    "nutritionPer100g": {
      "calories": 166,
      "protein": 6.2,
      "carbs": 22.8,
      "fat": 5.4,
      "fiber": 2.3
    },
    "ingredients": [
      {
        "name": "ماکارونی فرمی",
        "nameEn": "Short Pasta",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "ذرت پخته",
        "nameEn": "Sweet Corn",
        "amount": "0.75 پیمانه",
        "amountEn": "0.75 cup"
      },
      {
        "name": "خیارشور",
        "nameEn": "Pickles",
        "amount": "4 عدد",
        "amountEn": "4 pickles"
      },
      {
        "name": "فلفل دلمه‌ای",
        "nameEn": "Bell Pepper",
        "amount": "1 عدد",
        "amountEn": "1 small"
      },
      {
        "name": "ماست چکیده",
        "nameEn": "Thick Yogurt",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      }
    ],
    "steps": [
      "ماکارونی فرمی را در آب جوش و نمک بپزید و زیر آب سرد آبکش کنید تا کاملاً خنک شود.",
      "خیارشور، فلفل دلمه‌ای، هویج پخته و در صورت تمایل مرغ یا کالباس را نگینی خرد کنید.",
      "با ذرت و سس (ترکیب ماست چکیده، کمی مایونز، آبلیمو، آویشن، نمک و فلفل) مخلوط کرده و خنک سرو نمایید."
    ],
    "stepsEn": [
      "Boil short pasta in salted water, drain, and rinse under cold water to cool.",
      "Dice pickles, bell pepper, optional boiled carrot, and chicken or deli meat.",
      "Toss with sweet corn and a dressing of thick yogurt, a spoon of mayo, lemon, oregano, salt, and pepper; chill."
    ],
    "chefNote": "افزودن ۱ قاشق چای‌خوری پودر آویشن و آبلیمو طعم سالاد ماکارونی را فوق‌العاده می‌کند.",
    "chefNoteEn": "Dried oregano and fresh lemon juice make this pasta salad pop.",
    "economicTip": "بدون کالباس و گوشت هم کاملاً سیرکننده و اقتصادی است.",
    "economicTipEn": "Filling and budget-friendly even completely meat-free.",
    "substitutes": [
      "می‌توانید مرغ پخته ریش‌ریش برای پروتئین بیشتر اضافه کنید."
    ],
    "substitutesEn": [
      "Add shredded cooked chicken for a high-protein boost."
    ],
    "visualPalette": [
      "#FACC15",
      "#16A34A",
      "#EF4444"
    ],
    "dishStyle": "salad",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 84,
    "name": "ساندویچ تخم‌مرغ آب‌پز و سبزیجات",
    "nameEn": "Classic Boiled Egg & Veggie Sandwich",
    "category": "سرد و ساندویچ",
    "categoryEn": "Salads & Sandwiches",
    "mainIngredients": [
      "تخم‌مرغ",
      "نان"
    ],
    "optionalIngredients": [
      "گوجه",
      "خیار",
      "کاهو",
      "ماست",
      "پنیر"
    ],
    "timeMinutes": 15,
    "prepMinutes": 5,
    "cookMinutes": 10,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 1,
    "servingWeightGrams": 220,
    "customUnit": {
      "id": "sandwich",
      "labelFa": "هر عدد ساندویچ (۲۲۰ گرم)",
      "labelEn": "Per Sandwich (220g)",
      "grams": 220
    },
    "nutritionPer100g": {
      "calories": 172,
      "protein": 9.6,
      "carbs": 20.4,
      "fat": 5.8,
      "fiber": 2.2
    },
    "ingredients": [
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "نان باگت یا سنگک",
        "nameEn": "Bread Roll",
        "amount": "1 عدد",
        "amountEn": "1 roll"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomato",
        "amount": "1 عدد",
        "amountEn": "1 small"
      },
      {
        "name": "کاهو",
        "nameEn": "Lettuce",
        "amount": "2 برگ",
        "amountEn": "2 leaves"
      }
    ],
    "steps": [
      "تخم‌مرغ‌ها را ۱۰ دقیقه در آب بجوشانید و پس از سرد شدن پوست بگیرید.",
      "تخم‌مرغ‌ها را حلقه‌ای برش دهید یا با کمی ماست چکیده، نمک، فلفل سیاه و آویشن له کنید.",
      "داخل نان با کاهو، گوجه و خیار یا خیارشور ساندویچ کنید."
    ],
    "stepsEn": [
      "Hard-boil eggs for 10 minutes, cool in cold water, and peel.",
      "Slice or mash with a spoon of thick yogurt, salt, black pepper, and oregano.",
      "Layer into fresh bread with crisp lettuce, tomato, and cucumber or pickles."
    ],
    "chefNote": "سالم‌ترین و سریع‌ترین ساندویچ خانگی برای دانشگاه و محل کار.",
    "chefNoteEn": "The healthiest, quickest homemade lunch for school or work.",
    "economicTip": "کم‌هزینه و سرشار از پروتئین کامل.",
    "economicTipEn": "Ultra-budget and packed with complete protein.",
    "substitutes": [
      "کمی پنیر خامه‌ای یا ماست چکیده جایگزین عالی سس است."
    ],
    "substitutesEn": [
      "Use thick yogurt or cream cheese instead of mayo."
    ],
    "visualPalette": [
      "#FDE047",
      "#16A34A",
      "#DC2626"
    ],
    "dishStyle": "sandwich",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 85,
    "name": "ساندویچ پنیر، گردو و سبزی (لقمه سنتی)",
    "nameEn": "Persian Cheese, Walnut & Herb Wrap",
    "category": "سرد و ساندویچ",
    "categoryEn": "Salads & Sandwiches",
    "mainIngredients": [
      "نان",
      "پنیر",
      "گردو"
    ],
    "optionalIngredients": [
      "سبزی",
      "گوجه",
      "خیار"
    ],
    "timeMinutes": 5,
    "prepMinutes": 5,
    "cookMinutes": 0,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 1,
    "servingWeightGrams": 180,
    "customUnit": {
      "id": "sandwich",
      "labelFa": "هر عدد ساندویچ (۲۲۰ گرم)",
      "labelEn": "Per Sandwich (220g)",
      "grams": 220
    },
    "nutritionPer100g": {
      "calories": 242,
      "protein": 9.4,
      "carbs": 24.8,
      "fat": 11.6,
      "fiber": 2.8
    },
    "ingredients": [
      {
        "name": "نان سنگک یا لواش",
        "nameEn": "Flatbread",
        "amount": "1 عدد",
        "amountEn": "1 flatbread"
      },
      {
        "name": "پنیر سفید",
        "nameEn": "Feta/White Cheese",
        "amount": "60 گرم",
        "amountEn": "60g"
      },
      {
        "name": "گردو",
        "nameEn": "Walnuts",
        "amount": "3 عدد",
        "amountEn": "3 walnuts"
      },
      {
        "name": "سبزی خوردن",
        "nameEn": "Fresh Herbs",
        "amount": "1 دسته کوچک",
        "amountEn": "1 small bunch"
      }
    ],
    "steps": [
      "پنیر سفید را روی نان تازه قرار دهید.",
      "مغز گردوی خردشده و سبزی تازه (ریحان، نعنا، ترخون) یا گوجه و خیار را روی آن بچینید و لقمه بگیرید."
    ],
    "stepsEn": [
      "Spread or crumble white feta cheese over fresh flatbread.",
      "Top with walnuts, fresh herbs (basil, mint, tarragon), or sliced tomato and cucumber; roll into a wrap."
    ],
    "chefNote": "بدون نیاز به گاز و در ۵ دقیقه؛ سرشار از امگا ۳ و کلسیم.",
    "chefNoteEn": "No stove needed, ready in 5 minutes, rich in Omega-3 and calcium.",
    "economicTip": "ارزان‌ترین و سالم‌ترین شام سبک یا صبحانه.",
    "economicTipEn": "The cleanest, simplest no-cook meal.",
    "substitutes": [
      "در نبود گردو، با خیار و گوجه هم فوق‌العاده است."
    ],
    "substitutesEn": [
      "Delicious with just cucumber, tomato, and herbs if out of walnuts."
    ],
    "visualPalette": [
      "#FEF9C3",
      "#16A34A",
      "#92400E"
    ],
    "dishStyle": "sandwich",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 86,
    "name": "ساندویچ مرغ و قارچ پنیری",
    "nameEn": "Cheesy Chicken & Mushroom Sandwich",
    "category": "سرد و ساندویچ",
    "categoryEn": "Salads & Sandwiches",
    "mainIngredients": [
      "مرغ",
      "قارچ",
      "نان",
      "پیاز",
      "روغن"
    ],
    "optionalIngredients": [
      "پنیر",
      "فلفل دلمه‌ای",
      "کاهو",
      "گوجه"
    ],
    "timeMinutes": 30,
    "prepMinutes": 10,
    "cookMinutes": 20,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 260,
    "customUnit": {
      "id": "sandwich",
      "labelFa": "هر عدد ساندویچ (۲۲۰ گرم)",
      "labelEn": "Per Sandwich (220g)",
      "grams": 220
    },
    "nutritionPer100g": {
      "calories": 198,
      "protein": 16.4,
      "carbs": 18.2,
      "fat": 6.4,
      "fiber": 1.8
    },
    "ingredients": [
      {
        "name": "سینه مرغ نواری",
        "nameEn": "Sliced Chicken",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "قارچ",
        "nameEn": "Mushrooms",
        "amount": "150 گرم",
        "amountEn": "150g"
      },
      {
        "name": "پنیر",
        "nameEn": "Cheese",
        "amount": "40 گرم",
        "amountEn": "40g"
      },
      {
        "name": "نان ساندویچی",
        "nameEn": "Sandwich Rolls",
        "amount": "2 عدد",
        "amountEn": "2 rolls"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      }
    ],
    "steps": [
      "پیاز و مرغ نواری را با زردچوبه، پاپریکا، نمک و فلفل سیاه در روغن تفت دهید تا بپزد.",
      "قارچ ورقه‌شده و فلفل دلمه‌ای را با شعله بالا اضافه و سرخ کنید.",
      "پنیر را روی مواد بریزید و ۲ دقیقه در تابه را ببندید تا آب شود، سپس داخل نان با کاهو و گوجه سرو کنید."
    ],
    "stepsEn": [
      "Sauté onion and chicken strips with paprika, turmeric, salt, and pepper until cooked.",
      "Add sliced mushrooms and bell pepper over high heat until browned.",
      "Melt cheese over the filling for 2 minutes, then load into rolls with lettuce and tomato."
    ],
    "chefNote": "یک فست‌فود خانگی سالم و بسیار باکیفیت‌تر از بیرون.",
    "chefNoteEn": "A clean, homemade hot sandwich that beats takeout every time.",
    "economicTip": "با یک‌سوم هزینه ساندویچ بیرون ۲ پرس کامل می‌دهد.",
    "economicTipEn": "Costs a third of restaurant sandwiches.",
    "substitutes": [
      "بدون پنیر هم با کمی سس خردل یا ماست چکیده عالی است."
    ],
    "substitutesEn": [
      "Skip cheese and add a swipe of yogurt or mustard."
    ],
    "visualPalette": [
      "#D97706",
      "#FEF08A",
      "#16A34A"
    ],
    "dishStyle": "sandwich",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 87,
    "name": "ساندویچ کالباس و پنیر تنوری (اسنک)",
    "nameEn": "Toasted Deli & Cheese Melt Sandwich",
    "category": "سرد و ساندویچ",
    "categoryEn": "Salads & Sandwiches",
    "mainIngredients": [
      "کالباس",
      "پنیر",
      "نان"
    ],
    "optionalIngredients": [
      "گوجه",
      "قارچ",
      "فلفل دلمه‌ای",
      "کره"
    ],
    "timeMinutes": 15,
    "prepMinutes": 5,
    "cookMinutes": 10,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 210,
    "customUnit": {
      "id": "sandwich",
      "labelFa": "هر عدد ساندویچ (۲۲۰ گرم)",
      "labelEn": "Per Sandwich (220g)",
      "grams": 220
    },
    "nutritionPer100g": {
      "calories": 238,
      "protein": 12.2,
      "carbs": 22.6,
      "fat": 10.8,
      "fiber": 1.5
    },
    "ingredients": [
      {
        "name": "نان تست یا باگت",
        "nameEn": "Bread Slices / Rolls",
        "amount": "4 برش",
        "amountEn": "4 slices"
      },
      {
        "name": "کالباس",
        "nameEn": "Deli Meat",
        "amount": "100 گرم",
        "amountEn": "100g"
      },
      {
        "name": "پنیر",
        "nameEn": "Cheese",
        "amount": "60 گرم",
        "amountEn": "60g"
      },
      {
        "name": "گوجه و فلفل دلمه‌ای",
        "nameEn": "Tomato & Pepper",
        "amount": "به میزان لازم",
        "amountEn": "To taste"
      }
    ],
    "steps": [
      "کالباس، پنیر، فلفل دلمه‌ای و کمی آویشن را لای نان قرار دهید.",
      "بیرون نان را خیلی کم کره بزنید و در ساندویچ‌ساز یا تابه چدنی با فشار ملایم هر دو طرف را ۳ دقیقه برشته کنید تا پنیر آب شود."
    ],
    "stepsEn": [
      "Layer deli meat, cheese, diced bell pepper, and oregano between bread slices.",
      "Lightly butter the outside and press in a skillet or sandwich maker 3 minutes per side until crisp and melty."
    ],
    "chefNote": "در تابه معمولی هم با گذاشتن یک قابلمه سنگین روی ساندویچ دقیقاً مثل اسنک‌ساز ترد می‌شود.",
    "chefNoteEn": "Press with a heavy pot in a regular skillet for panini-press crispness.",
    "economicTip": "در ۱۰ دقیقه آماده و بسیار بچه‌پسند.",
    "economicTipEn": "Ready in 10 minutes and loved by kids.",
    "substitutes": [
      "به جای کالباس می‌توانید مرغ پخته یا قارچ تفت‌داده بگذارید."
    ],
    "substitutesEn": [
      "Swap deli meat for sautéed mushrooms or shredded chicken."
    ],
    "visualPalette": [
      "#EA580C",
      "#FACC15",
      "#DC2626"
    ],
    "dishStyle": "sandwich",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 88,
    "name": "بورانی بادمجان کبابی",
    "nameEn": "Borani Bademjan (Smoky Eggplant Yogurt Dip)",
    "category": "پیش‌غذا و سبک",
    "categoryEn": "Appetizers & Light Meals",
    "mainIngredients": [
      "بادمجان",
      "ماست",
      "سیر"
    ],
    "optionalIngredients": [
      "گردو",
      "نان",
      "سبزی"
    ],
    "timeMinutes": 25,
    "prepMinutes": 10,
    "cookMinutes": 15,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 220,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر پیاله پیش‌غذا (۱۱۰ گرم)",
      "labelEn": "Per Small Bowl (110g)",
      "grams": 110
    },
    "nutritionPer100g": {
      "calories": 78,
      "protein": 4.1,
      "carbs": 7.6,
      "fat": 3.4,
      "fiber": 2.4
    },
    "ingredients": [
      {
        "name": "بادمجان",
        "nameEn": "Eggplants",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "ماست چکیده",
        "nameEn": "Thick Yogurt",
        "amount": "1.5 پیمانه",
        "amountEn": "1.5 cups"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "2 حبه",
        "amountEn": "2 cloves"
      },
      {
        "name": "نان",
        "nameEn": "Bread",
        "amount": "به میزان لازم",
        "amountEn": "To serve"
      }
    ],
    "steps": [
      "بادمجان‌ها را روی شعله کبابی کرده، پوست بگیرید، ساطوری کنید و بگذارید کاملاً خنک شود.",
      "ماست چکیده، سیر رنده‌شده، نمک، فلفل سیاه و نعنا خشک را مخلوط کنید.",
      "بادمجان خنک‌شده را با ماست ترکیب کنید و با گردو و نان تازه سرو نمایید."
    ],
    "stepsEn": [
      "Flame-roast eggplants, peel, chop finely, and let cool completely.",
      "Whisk thick yogurt with grated garlic, salt, black pepper, and dried mint.",
      "Fold cooled smoky eggplant into yogurt and top with optional walnuts."
    ],
    "chefNote": "صفر قطره روغن! بسیار سالم، کم‌کالری و خوش‌طعم.",
    "chefNoteEn": "Zero oil! Refreshing, light, and smoky.",
    "economicTip": "فوق‌العاده اقتصادی و مناسب شام سبک تابستانی.",
    "economicTipEn": "Ultra-budget and ideal for light warm-weather dinners.",
    "substitutes": [
      "می‌توانید کمی گل سرخ خشک روی آن بپاشید."
    ],
    "substitutesEn": [
      "Garnish with dried rose petals for a traditional touch."
    ],
    "visualPalette": [
      "#F5F5F4",
      "#581C87",
      "#16A34A"
    ],
    "dishStyle": "dip",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": false
  },
  {
    "id": 89,
    "name": "بورانی اسفناج و ماست",
    "nameEn": "Borani Esfenaj (Spinach & Garlic Yogurt)",
    "category": "پیش‌غذا و سبک",
    "categoryEn": "Appetizers & Light Meals",
    "mainIngredients": [
      "اسفناج",
      "ماست",
      "سیر"
    ],
    "optionalIngredients": [
      "گردو",
      "پیاز",
      "نان"
    ],
    "timeMinutes": 20,
    "prepMinutes": 10,
    "cookMinutes": 10,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 210,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر پیاله پیش‌غذا (۱۱۰ گرم)",
      "labelEn": "Per Small Bowl (110g)",
      "grams": 110
    },
    "nutritionPer100g": {
      "calories": 74,
      "protein": 4.8,
      "carbs": 6.2,
      "fat": 3.1,
      "fiber": 2.2
    },
    "ingredients": [
      {
        "name": "اسفناج",
        "nameEn": "Fresh Spinach",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "ماست چکیده",
        "nameEn": "Thick Yogurt",
        "amount": "1.5 پیمانه",
        "amountEn": "1.5 cups"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "2 حبه",
        "amountEn": "2 cloves"
      },
      {
        "name": "گردو",
        "nameEn": "Walnuts (optional)",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "اسفناج شسته و خردشده را در قابلمه با در بسته بدون آب اضافه ۵ دقیقه بپزید تا نرم شود، سپس آب اضافه آن را بگیرید و بگذارید خنک شود.",
      "ماست چکیده، سیر رنده‌شده، نمک و فلفل سیاه را هم بزنید.",
      "اسفناج خنک‌شده را با ماست مخلوط کرده و با گردو یا پیازداغ تزیین کنید."
    ],
    "stepsEn": [
      "Steam chopped spinach covered in its own moisture for 5 minutes; drain excess liquid and cool.",
      "Whisk thick yogurt with grated garlic, salt, and black pepper.",
      "Fold cooled spinach into the yogurt and garnish with walnuts or crispy onions."
    ],
    "chefNote": "هیچ‌وقت اسفناج داغ را داخل ماست نریزید تا ماست آب نیندازد.",
    "chefNoteEn": "Always cool spinach completely before folding into yogurt so it stays thick.",
    "economicTip": "غنی از کلسیم و آهن با هزینه بسیار کم.",
    "economicTipEn": "Rich in calcium and iron at tiny cost.",
    "substitutes": [
      "با نان سنگک یک شام سبک و رژیمی عالی است."
    ],
    "substitutesEn": [
      "Enjoy with warm flatbread as a light dinner."
    ],
    "visualPalette": [
      "#16A34A",
      "#F5F5F4",
      "#92400E"
    ],
    "dishStyle": "dip",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": false
  },
  {
    "id": 90,
    "name": "پوره سیب‌زمینی کره‌ای لطیف",
    "nameEn": "Silky Buttered Mashed Potatoes",
    "category": "پیش‌غذا و سبک",
    "categoryEn": "Appetizers & Light Meals",
    "mainIngredients": [
      "سیب‌زمینی",
      "کره",
      "شیر"
    ],
    "optionalIngredients": [
      "پنیر",
      "سیر",
      "سبزی"
    ],
    "timeMinutes": 30,
    "prepMinutes": 10,
    "cookMinutes": 20,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 240,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر پیاله پیش‌غذا (۱۱۰ گرم)",
      "labelEn": "Per Small Bowl (110g)",
      "grams": 110
    },
    "nutritionPer100g": {
      "calories": 126,
      "protein": 2.8,
      "carbs": 17.6,
      "fat": 4.9,
      "fiber": 1.9
    },
    "ingredients": [
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "3 عدد بزرگ",
        "amountEn": "3 large"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "25 گرم",
        "amountEn": "25g"
      },
      {
        "name": "شیر گرم",
        "nameEn": "Warm Milk",
        "amount": "0.5 پیمانه",
        "amountEn": "0.5 cup"
      }
    ],
    "steps": [
      "سیب‌زمینی‌ها را پوست گرفته، چهارقاچ کنید و در آب نمک ۲۰ دقیقه بپزید تا کاملاً نرم شوند.",
      "آب را خالی کرده و سیب‌زمینی داغ را بلافاصله با کره له کنید.",
      "شیر گرم، نمک و فلفل سیاه را کم‌کم اضافه کرده هم بزنید تا پوره کاملاً لطیف و یکدست شود."
    ],
    "stepsEn": [
      "Peel, quarter, and boil potatoes in salted water for 20 minutes until fork-tender.",
      "Drain well and mash hot potatoes immediately with butter.",
      "Beat in warm milk, salt, and black pepper gradually until velvety smooth."
    ],
    "chefNote": "همیشه شیر را قبل از اضافه کردن گرم کنید تا پوره سرد و چسبناک نشود.",
    "chefNoteEn": "Warm the milk first so the mash stays fluffy and never gummy.",
    "economicTip": "ارزان، لطیف و بسیار محبوب کودکان.",
    "economicTipEn": "Budget-friendly, soothing, and loved by kids.",
    "substitutes": [
      "در نبود شیر، از کمی آب پخت خود سیب‌زمینی استفاده کنید."
    ],
    "substitutesEn": [
      "Use a splash of reserved potato boiling water if out of milk."
    ],
    "visualPalette": [
      "#FEF9C3",
      "#F59E0B",
      "#16A34A"
    ],
    "dishStyle": "dip",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 91,
    "name": "سالاد شیرازی و نخود پروتئینی",
    "nameEn": "Shirazi Salad with Protein Chickpeas",
    "category": "سرد و ساندویچ",
    "categoryEn": "Salads & Sandwiches",
    "mainIngredients": [
      "خیار",
      "گوجه",
      "پیاز",
      "نخود"
    ],
    "optionalIngredients": [
      "سبزی",
      "نان"
    ],
    "timeMinutes": 10,
    "prepMinutes": 10,
    "cookMinutes": 0,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 230,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر پیاله سالاد (۱۶۰ گرم)",
      "labelEn": "Per Salad Bowl (160g)",
      "grams": 160
    },
    "nutritionPer100g": {
      "calories": 92,
      "protein": 4.2,
      "carbs": 14.8,
      "fat": 1.6,
      "fiber": 3.8
    },
    "ingredients": [
      {
        "name": "خیار",
        "nameEn": "Cucumbers",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "گوجه",
        "nameEn": "Tomatoes",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "0.5 عدد",
        "amountEn": "0.5 small"
      },
      {
        "name": "نخود پخته",
        "nameEn": "Cooked Chickpeas",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      }
    ],
    "steps": [
      "خیار، گوجه و پیاز را نگینی ریز یک‌اندازه خرد کنید.",
      "نخود پخته سرد را اضافه کنید تا سالاد به یک وعده کامل تبدیل شود.",
      "با آبغوره یا آبلیمو تازه، نعنا خشک، نمک، فلفل سیاه و ۱ قاشق روغن زیتون مخلوط کرده و خنک سرو نمایید."
    ],
    "stepsEn": [
      "Finely dice cucumber, tomato, and onion into uniform cubes.",
      "Toss in chilled cooked chickpeas to turn Shirazi salad into a full meal.",
      "Dress with sour grape juice or lemon, dried mint, salt, pepper, and 1 tbsp olive oil."
    ],
    "chefNote": "افزودن نخود پخته سالاد شیرازی را به یک شام سبک، رژیمی و سیرکننده تبدیل می‌کند.",
    "chefNoteEn": "Adding chickpeas upgrades classic Shirazi salad into a satisfying high-fiber meal.",
    "economicTip": "بدون نیاز به پخت‌وپز و فوق‌العاده سالم.",
    "economicTipEn": "No-cook, refreshing, and ultra-healthy.",
    "substitutes": [
      "می‌توانید پنیر سفید خردشده یا ذرت هم اضافه کنید."
    ],
    "substitutesEn": [
      "Toss in crumbled feta or sweet corn for extra flavor."
    ],
    "visualPalette": [
      "#16A34A",
      "#DC2626",
      "#FDE047"
    ],
    "dishStyle": "salad",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 92,
    "name": "سالاد سزار خانگی با مرغ گریل",
    "nameEn": "Homemade Grilled Chicken Caesar Salad",
    "category": "سرد و ساندویچ",
    "categoryEn": "Salads & Sandwiches",
    "mainIngredients": [
      "کاهو",
      "مرغ",
      "نان",
      "سیر"
    ],
    "optionalIngredients": [
      "پنیر",
      "ماست",
      "روغن"
    ],
    "timeMinutes": 30,
    "prepMinutes": 15,
    "cookMinutes": 15,
    "budgetLevel": "متوسط",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 260,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر پیاله سالاد (۱۶۰ گرم)",
      "labelEn": "Per Salad Bowl (160g)",
      "grams": 160
    },
    "nutritionPer100g": {
      "calories": 148,
      "protein": 14.6,
      "carbs": 9.8,
      "fat": 5.6,
      "fiber": 2.1
    },
    "ingredients": [
      {
        "name": "کاهو رسمی",
        "nameEn": "Romaine Lettuce",
        "amount": "1 بوته کوچک",
        "amountEn": "1 small head"
      },
      {
        "name": "سینه مرغ",
        "nameEn": "Chicken Breast",
        "amount": "200 گرم",
        "amountEn": "200g"
      },
      {
        "name": "نان تست مکعبی",
        "nameEn": "Cubed Bread",
        "amount": "2 برش",
        "amountEn": "2 slices"
      },
      {
        "name": "ماست چکیده و سیر",
        "nameEn": "Yogurt & Garlic",
        "amount": "3 قاشق ماست + 1 حبه سیر",
        "amountEn": "3 tbsp yogurt + 1 clove"
      }
    ],
    "steps": [
      "سینه مرغ را با نمک، فلفل، پاپریکا و آبلیمو در تابه گریل یا سرخ کنید و نواری برش دهید.",
      "نان‌های مکعبی را با کمی روغن و پودر سیر در تابه تفت دهید تا کروتان ترد شود.",
      "سس سالم را با ماست چکیده، ۱ قاشق مایونز، سیر رنده‌شده، آبلیمو و پنیر رنده‌شده هم بزنید.",
      "کاهوی خردشده، مرغ، کروتان و سس را مخلوط کرده و تازه سرو نمایید."
    ],
    "stepsEn": [
      "Pan-grill seasoned chicken breast and slice into strips.",
      "Toast cubed bread in a skillet with oil and garlic powder for crunchy croutons.",
      "Whisk thick yogurt, 1 tbsp mayo, grated garlic, lemon juice, and grated cheese for a lighter dressing.",
      "Toss crisp romaine, chicken, croutons, and dressing right before serving."
    ],
    "chefNote": "سس پایه ماست چکیده کالری سالاد سزار را به نصف کاهش می‌دهد.",
    "chefNoteEn": "A yogurt-based dressing cuts classic Caesar calories in half.",
    "economicTip": "یک‌سوم هزینه سالاد سزار رستورانی.",
    "economicTipEn": "One-third the cost of restaurant Caesar salad.",
    "substitutes": [
      "اگر پنیر پارمسان ندارید، پنیر پیتزا یا صبحانه رنده‌شده هم کارساز است."
    ],
    "substitutesEn": [
      "Use any grated hard cheese if out of Parmesan."
    ],
    "visualPalette": [
      "#16A34A",
      "#D97706",
      "#FEF9C3"
    ],
    "dishStyle": "salad",
    "isVegetarian": false,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 93,
    "name": "سالاد کلم و هویج (کلسلاو خانگی)",
    "nameEn": "Crunchy Cabbage & Carrot Slaw",
    "category": "سرد و ساندویچ",
    "categoryEn": "Salads & Sandwiches",
    "mainIngredients": [
      "کلم",
      "هویج",
      "ماست"
    ],
    "optionalIngredients": [
      "ذرت",
      "گردو"
    ],
    "timeMinutes": 10,
    "prepMinutes": 10,
    "cookMinutes": 0,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 180,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر پیاله سالاد (۱۶۰ گرم)",
      "labelEn": "Per Salad Bowl (160g)",
      "grams": 160
    },
    "nutritionPer100g": {
      "calories": 76,
      "protein": 2.4,
      "carbs": 11.2,
      "fat": 2.4,
      "fiber": 3.1
    },
    "ingredients": [
      {
        "name": "کلم برگ",
        "nameEn": "Cabbage",
        "amount": "250 گرم",
        "amountEn": "250g"
      },
      {
        "name": "هویج",
        "nameEn": "Carrots",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "ماست چکیده",
        "nameEn": "Thick Yogurt",
        "amount": "4 قاشق غذاخوری",
        "amountEn": "4 tbsp"
      }
    ],
    "steps": [
      "کلم برگ را بسیار ریز خلالی و هویج را درشت رنده کنید.",
      "ماست چکیده، ۱ قاشق مایونز، ۱ قاشق آبلیمو، نمک و کمی شکر یا عسل را هم بزنید.",
      "سس را با کلم و هویج (و در صورت تمایل ذرت و گردو) مخلوط کرده و ۳۰ دقیقه در یخچال خنک کنید."
    ],
    "stepsEn": [
      "Finely shred cabbage and coarsely grate carrots.",
      "Whisk thick yogurt, 1 tbsp mayo, 1 tbsp lemon juice, salt, and a touch of honey.",
      "Toss with veggies and optional corn or walnuts; chill 30 minutes."
    ],
    "chefNote": "استراحت ۳۰ دقیقه‌ای در یخچال باعث می‌شود کلم نرم و خوش‌طعم شود.",
    "chefNoteEn": "Chilling for 30 minutes softens the cabbage and melds the flavors.",
    "economicTip": "بسیار ارزان، ترد و مناسب کنار انواع کتلت و ساندویچ.",
    "economicTipEn": "Super affordable crunchy side for cutlets and sandwiches.",
    "substitutes": [
      "می‌توانید کمی کشمش هم برای طعم ملس اضافه کنید."
    ],
    "substitutesEn": [
      "Add a handful of raisins for a classic sweet-tangy twist."
    ],
    "visualPalette": [
      "#F97316",
      "#84CC16",
      "#FEF9C3"
    ],
    "dishStyle": "salad",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 94,
    "name": "ماست و خیار و گردو (آب‌دوغ خیار فوری)",
    "nameEn": "Abdoogh Khiar (Chilled Persian Yogurt & Cucumber Soup)",
    "category": "پیش‌غذا و سبک",
    "categoryEn": "Appetizers & Light Meals",
    "mainIngredients": [
      "ماست",
      "خیار",
      "سبزی",
      "نان"
    ],
    "optionalIngredients": [
      "گردو"
    ],
    "timeMinutes": 10,
    "prepMinutes": 10,
    "cookMinutes": 0,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 320,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 98,
      "protein": 4.4,
      "carbs": 12.6,
      "fat": 3.2,
      "fiber": 1.8
    },
    "ingredients": [
      {
        "name": "ماست",
        "nameEn": "Yogurt",
        "amount": "2 پیمانه",
        "amountEn": "2 cups"
      },
      {
        "name": "خیار",
        "nameEn": "Cucumbers",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "سبزی خوردن (نعنا، ترخون، ریحان)",
        "nameEn": "Fresh Herbs",
        "amount": "0.5 پیمانه",
        "amountEn": "0.5 cup"
      },
      {
        "name": "گردو",
        "nameEn": "Walnuts",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "نان خشک یا سنگک",
        "nameEn": "Flatbread",
        "amount": "به میزان لازم",
        "amountEn": "To serve"
      }
    ],
    "steps": [
      "ماست را با ۱ لیوان آب سرد و نمک خوب هم بزنید تا یکدست شود.",
      "خیار نگینی، سبزی خردشده، نعنا خشک، گردوی خردشده و چند تکه یخ اضافه کنید.",
      "هنگام سرو نان را داخل آن تیلیت کرده و خنک نوش جان کنید."
    ],
    "stepsEn": [
      "Whisk yogurt with 1 cup cold water and salt until smooth.",
      "Stir in diced cucumber, chopped fresh herbs, dried mint, crushed walnuts, and ice cubes.",
      "Top with torn pieces of bread right before eating and enjoy chilled."
    ],
    "chefNote": "بهترین و خنک‌ترین غذای بدون پخت برای روزهای گرم تابستان.",
    "chefNoteEn": "The ultimate refreshing no-cook Persian summer meal.",
    "economicTip": "در ۱۰ دقیقه بدون روشن کردن گاز آماده می‌شود.",
    "economicTipEn": "Ready in 10 minutes with zero stove heat.",
    "substitutes": [
      "اگر سبزی تازه ندارید، نعنا خشک و گل سرخ عالی است."
    ],
    "substitutesEn": [
      "Dried mint works wonderfully if fresh herbs are unavailable."
    ],
    "visualPalette": [
      "#F5F5F4",
      "#16A34A",
      "#D97706"
    ],
    "dishStyle": "soup",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 95,
    "name": "حمص خانگی سریع (دیپ نخود)",
    "nameEn": "Creamy Homemade Hummus",
    "category": "پیش‌غذا و سبک",
    "categoryEn": "Appetizers & Light Meals",
    "mainIngredients": [
      "نخود",
      "سیر",
      "روغن"
    ],
    "optionalIngredients": [
      "نان",
      "ماست"
    ],
    "timeMinutes": 10,
    "prepMinutes": 10,
    "cookMinutes": 0,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 150,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر پیاله پیش‌غذا (۱۱۰ گرم)",
      "labelEn": "Per Small Bowl (110g)",
      "grams": 110
    },
    "nutritionPer100g": {
      "calories": 168,
      "protein": 7.6,
      "carbs": 18.4,
      "fat": 7.2,
      "fiber": 5.4
    },
    "ingredients": [
      {
        "name": "نخود پخته",
        "nameEn": "Cooked Chickpeas",
        "amount": "1.5 پیمانه",
        "amountEn": "1.5 cups"
      },
      {
        "name": "سیر",
        "nameEn": "Garlic",
        "amount": "2 حبه",
        "amountEn": "2 cloves"
      },
      {
        "name": "روغن زیتون یا مایع",
        "nameEn": "Olive Oil",
        "amount": "3 قاشق غذاخوری",
        "amountEn": "3 tbsp"
      },
      {
        "name": "نان",
        "nameEn": "Flatbread",
        "amount": "به میزان لازم",
        "amountEn": "To serve"
      }
    ],
    "steps": [
      "نخود پخته را با سیر، ۲ قاشق آبلیمو، ۲ قاشق روغن زیتون، زیره، نمک و ۲ قاشق از آب نخود (یا ماست) در مخلوط‌کن یا با گوشت‌کوب کاملاً پوره کنید.",
      "اگر ارده دارید ۲ قاشق اضافه کنید تا طعم اصیل‌تر شود.",
      "در بشقاب پهن کرده، کمی روغن زیتون و پاپریکا روی آن بریزید و با نان یا سبزیجات سرو کنید."
    ],
    "stepsEn": [
      "Blend cooked chickpeas, garlic, 2 tbsp lemon juice, olive oil, cumin, salt, and 2 tbsp chickpea liquid (or yogurt) until silky.",
      "Optionally add 2 tbsp tahini for classic richness.",
      "Swirl onto a plate, drizzle with oil and paprika, and serve with warm flatbread."
    ],
    "chefNote": "اضافه کردن ۲ تکه یخ حین میکس کردن، حمص را فوق‌العاده لطیف و روشن می‌کند.",
    "chefNoteEn": "Blending in 2 ice cubes whips hummus into an ultra-creamy, light texture.",
    "economicTip": "سرشار از پروتئین گیاهی و بسیار ارزان.",
    "economicTipEn": "High plant protein and ultra-budget.",
    "substitutes": [
      "بدون ارده هم با کمی ماست چکیده و روغن زیتون عالی می‌شود."
    ],
    "substitutesEn": [
      "Thick yogurt + olive oil works great if you have no tahini."
    ],
    "visualPalette": [
      "#FEF3C7",
      "#D97706",
      "#DC2626"
    ],
    "dishStyle": "dip",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 96,
    "name": "حلیم جو دوسر یا گندم فوری (اوتمیل)",
    "nameEn": "Warm Cinnamon Oat / Barley Porridge",
    "category": "صبحانه و سبک",
    "categoryEn": "Breakfast & Light",
    "mainIngredients": [
      "جو",
      "شیر"
    ],
    "optionalIngredients": [
      "کره",
      "گردو"
    ],
    "timeMinutes": 12,
    "prepMinutes": 2,
    "cookMinutes": 10,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 1,
    "servingWeightGrams": 250,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 108,
      "protein": 4.6,
      "carbs": 15.4,
      "fat": 3.1,
      "fiber": 2.4
    },
    "ingredients": [
      {
        "name": "جو پرک",
        "nameEn": "Rolled Oats/Barley",
        "amount": "0.5 پیمانه",
        "amountEn": "0.5 cup"
      },
      {
        "name": "شیر",
        "nameEn": "Milk",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      },
      {
        "name": "گردو",
        "nameEn": "Walnuts (optional)",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      }
    ],
    "steps": [
      "جو پرک و شیر را در شیرجوش روی حرارت ملایم بریزید و مرتب هم بزنید تا ۷ تا ۸ دقیقه بپزد و غلیظ شود.",
      "کمی دارچین و در صورت تمایل عسل، خرما یا گردو روی آن بریزید و گرم سرو کنید."
    ],
    "stepsEn": [
      "Simmer rolled oats or barley in milk over medium-low heat for 7–8 minutes, stirring occasionally until creamy.",
      "Top with cinnamon, optional honey or dates, and chopped walnuts; serve warm."
    ],
    "chefNote": "سالم‌ترین صبحانه پرفیبر که تا ظهر شما را سیر نگه می‌دارد.",
    "chefNoteEn": "A high-fiber breakfast that keeps you energized until lunch.",
    "economicTip": "در ۱۰ دقیقه با کمترین هزینه آماده است.",
    "economicTipEn": "Ready in 10 minutes for pennies.",
    "substitutes": [
      "اگر شیر ندارید با آب بپزید و در آخر کمی کره اضافه کنید."
    ],
    "substitutesEn": [
      "Cook in water and swirl in a pat of butter if out of milk."
    ],
    "visualPalette": [
      "#FEF3C7",
      "#D97706",
      "#78350F"
    ],
    "dishStyle": "soup",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 97,
    "name": "شیربرنج سنتی ایرانی",
    "nameEn": "Shir Berenj (Persian Creamy Rice Pudding)",
    "category": "صبحانه و سبک",
    "categoryEn": "Breakfast & Light",
    "mainIngredients": [
      "برنج",
      "شیر"
    ],
    "optionalIngredients": [
      "کره",
      "گردو"
    ],
    "timeMinutes": 50,
    "prepMinutes": 10,
    "cookMinutes": 40,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 250,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر کاسه متوسط (۲۵۰ گرم)",
      "labelEn": "Per Medium Bowl (250g)",
      "grams": 250
    },
    "nutritionPer100g": {
      "calories": 124,
      "protein": 3.8,
      "carbs": 21.4,
      "fat": 2.6,
      "fiber": 0.6
    },
    "ingredients": [
      {
        "name": "برنج نیم‌دانه یا معمولی",
        "nameEn": "Rice",
        "amount": "0.5 پیمانه",
        "amountEn": "0.5 cup"
      },
      {
        "name": "شیر",
        "nameEn": "Milk",
        "amount": "3 پیمانه",
        "amountEn": "3 cups"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "10 گرم",
        "amountEn": "10g"
      }
    ],
    "steps": [
      "برنج شسته‌شده را با ۲ لیوان آب بپزید تا دانه‌های برنج کاملاً باز و نرم شوند.",
      "شیر را اضافه کنید و روی حرارت ملایم ۲۰ دقیقه مرتب هم بزنید تا کاملاً غلیظ و کرمی شود.",
      "در ۵ دقیقه آخر کمی گلاب و کره اضافه کنید و با شیره انگور، عسل، مربا یا دارچین سرو نمایید."
    ],
    "stepsEn": [
      "Boil rinsed rice in 2 cups water until grains are completely soft and open.",
      "Pour in milk and simmer gently for 20 minutes, stirring frequently until creamy and thick.",
      "Add a splash of rosewater and butter in the last 5 minutes; serve with honey, jam, or cinnamon."
    ],
    "chefNote": "استفاده از برنج نیم‌دانه ایرانی هم ارزان‌تر است و هم لعاب بسیار بهتری به شیربرنج می‌دهد.",
    "chefNoteEn": "Broken Persian rice costs less and creates an even creamier pudding.",
    "economicTip": "یک صبحانه یا افطاری سنتی بسیار مقوی و ارزان.",
    "economicTipEn": "A comforting traditional breakfast or light supper.",
    "substitutes": [
      "می‌توانید روی آن گردو و پودر دارچین بپاشید."
    ],
    "substitutesEn": [
      "Garnish with crushed walnuts and cinnamon."
    ],
    "visualPalette": [
      "#FFFFFF",
      "#FEF3C7",
      "#D97706"
    ],
    "dishStyle": "soup",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 98,
    "name": "فرنی آرد برنج یا آرد ساده",
    "nameEn": "Fereni (Rosewater Milk Pudding)",
    "category": "صبحانه و سبک",
    "categoryEn": "Breakfast & Light",
    "mainIngredients": [
      "شیر",
      "آرد"
    ],
    "optionalIngredients": [
      "کره",
      "گردو"
    ],
    "timeMinutes": 20,
    "prepMinutes": 5,
    "cookMinutes": 15,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 200,
    "customUnit": {
      "id": "bowl",
      "labelFa": "هر پیاله پیش‌غذا (۱۱۰ گرم)",
      "labelEn": "Per Small Bowl (110g)",
      "grams": 110
    },
    "nutritionPer100g": {
      "calories": 118,
      "protein": 3.6,
      "carbs": 18.8,
      "fat": 3.1,
      "fiber": 0.3
    },
    "ingredients": [
      {
        "name": "شیر",
        "nameEn": "Milk",
        "amount": "2 پیمانه",
        "amountEn": "2 cups"
      },
      {
        "name": "آرد (برنج یا گندم)",
        "nameEn": "Rice/Wheat Flour",
        "amount": "2 قاشق غذاخوری",
        "amountEn": "2 tbsp"
      },
      {
        "name": "کره",
        "nameEn": "Butter",
        "amount": "10 گرم",
        "amountEn": "10g"
      }
    ],
    "steps": [
      "آرد و ۲ قاشق شکر را در شیر سرد حل کنید تا هیچ گلوله‌ای نماند.",
      "روی حرارت ملایم قرار دهید و مداوم هم بزنید تا به غلظت ماست برسد.",
      "در لحظه آخر کمی گلاب و کره بزنید، در کاسه بکشید و با دارچین یا گردو تزیین کنید."
    ],
    "stepsEn": [
      "Whisk flour and 2 tbsp sugar into cold milk until completely lump-free.",
      "Cook over low heat, stirring constantly until thickened to yogurt consistency.",
      "Stir in rosewater and butter, pour into bowls, and dust with cinnamon."
    ],
    "chefNote": "حل کردن آرد در شیر سرد (قبل از روشن کردن شعله) مانع گلوله شدن فرنی می‌شود.",
    "chefNoteEn": "Always dissolve flour in cold milk before turning on the heat.",
    "economicTip": "عصرانه سبک، سریع و فوق‌العاده مناسب کودکان.",
    "economicTipEn": "Quick, soothing, and ideal for kids.",
    "substitutes": [
      "می‌توانید به جای شکر، هنگام سرو عسل روی آن بریزید."
    ],
    "substitutesEn": [
      "Omit sugar and drizzle with honey when serving."
    ],
    "visualPalette": [
      "#FFFFFF",
      "#FEF9C3",
      "#92400E"
    ],
    "dishStyle": "dip",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 99,
    "name": "پیتزای تابه‌ای فوری بدون فر",
    "nameEn": "15-Minute No-Oven Skillet Pizza",
    "category": "پاستا و ماکارونی",
    "categoryEn": "Pasta & Noodles",
    "mainIngredients": [
      "نان",
      "رب",
      "پنیر",
      "قارچ"
    ],
    "optionalIngredients": [
      "سوسیس",
      "کالباس",
      "فلفل دلمه‌ای",
      "ذرت",
      "گوجه"
    ],
    "timeMinutes": 20,
    "prepMinutes": 10,
    "cookMinutes": 10,
    "budgetLevel": "اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 240,
    "customUnit": {
      "id": "plate",
      "labelFa": "هر بشقاب متوسط (۲۶۰ گرم)",
      "labelEn": "Per Plate (260g)",
      "grams": 260
    },
    "nutritionPer100g": {
      "calories": 228,
      "protein": 10.6,
      "carbs": 26.4,
      "fat": 8.8,
      "fiber": 2.1
    },
    "ingredients": [
      {
        "name": "نان پیتزا یا لواش دولایه",
        "nameEn": "Flatbread / Pizza Base",
        "amount": "1 عدد",
        "amountEn": "1 base"
      },
      {
        "name": "رب و آویشن",
        "nameEn": "Tomato Paste & Oregano",
        "amount": "1.5 قاشق غذاخوری",
        "amountEn": "1.5 tbsp"
      },
      {
        "name": "پنیر پیتزا",
        "nameEn": "Shredded Cheese",
        "amount": "100 گرم",
        "amountEn": "100g"
      },
      {
        "name": "قارچ و فلفل دلمه‌ای",
        "nameEn": "Mushrooms & Bell Pepper",
        "amount": "150 گرم",
        "amountEn": "150g"
      }
    ],
    "steps": [
      "رب را با کمی آب، روغن، آویشن و پودر سیر مخلوط کنید و روی نان بمالید.",
      "یک لایه نازک پنیر، سپس قارچ تفت‌داده، فلفل دلمه‌ای، ذرت و در صورت تمایل سوسیس یا کالباس بچینید و روی آن بقیه پنیر را بریزید.",
      "در تابه چرب‌شده با شعله بسیار ملایم و در بسته ۸ تا ۱۰ دقیقه بپزید تا کف نان ترد و پنیر کاملاً آب شود."
    ],
    "stepsEn": [
      "Mix tomato paste with a splash of water, oil, oregano, and garlic powder; spread over flatbread.",
      "Top with a base layer of cheese, sautéed mushrooms, bell pepper, corn, optional sausage, and remaining cheese.",
      "Cook covered in a lightly oiled skillet over very low heat for 8–10 minutes until crust crisps and cheese melts."
    ],
    "chefNote": "اگر نان لواش استفاده می‌کنید، دو لایه نان با کمی پنیر بین آن‌ها بگذارید تا کف پیتزا ترد شود.",
    "chefNoteEn": "Stack two flatbreads with a pinch of cheese between them for a crispier crust.",
    "economicTip": "در ۲۰ دقیقه بدون فر و با یک‌چهارم قیمت پیتزای بیرون.",
    "economicTipEn": "Ready in 20 minutes without an oven at a quarter of delivery cost.",
    "substitutes": [
      "با مرغ پخته ریش‌ریش هم پیتزای مرغ عالی می‌شود."
    ],
    "substitutesEn": [
      "Top with shredded cooked chicken for a BBQ or garlic chicken pizza."
    ],
    "visualPalette": [
      "#DC2626",
      "#FACC15",
      "#16A34A"
    ],
    "dishStyle": "pasta",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 100,
    "name": "گراتن سیب‌زمینی و مرغ تابه‌ای",
    "nameEn": "Creamy Skillet Potato & Chicken Gratin",
    "category": "کباب و خوراک",
    "categoryEn": "Kebabs & Roasts",
    "mainIngredients": [
      "سیب‌زمینی",
      "مرغ",
      "شیر",
      "پنیر",
      "کره"
    ],
    "optionalIngredients": [
      "قارچ",
      "پیاز",
      "آرد"
    ],
    "timeMinutes": 45,
    "prepMinutes": 15,
    "cookMinutes": 30,
    "budgetLevel": "متوسط",
    "difficulty": "متوسط",
    "baseServings": 3,
    "servingWeightGrams": 310,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 176,
      "protein": 12.2,
      "carbs": 16.4,
      "fat": 6.8,
      "fiber": 1.9
    },
    "ingredients": [
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potatoes",
        "amount": "3 عدد",
        "amountEn": "3 medium"
      },
      {
        "name": "مرغ پخته یا تفت‌داده",
        "nameEn": "Cooked Chicken",
        "amount": "200 گرم",
        "amountEn": "200g"
      },
      {
        "name": "شیر",
        "nameEn": "Milk",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      },
      {
        "name": "پنیر",
        "nameEn": "Shredded Cheese",
        "amount": "70 گرم",
        "amountEn": "70g"
      },
      {
        "name": "کره و آرد",
        "nameEn": "Butter & Flour",
        "amount": "15 گرم کره + 1 قاشق آرد",
        "amountEn": "15g butter + 1 tbsp flour"
      }
    ],
    "steps": [
      "سیب‌زمینی‌ها را حلقه‌ای نازک برش داده و ۱۰ دقیقه نیم‌پز یا در تابه کمی سرخ کنید.",
      "سس بشامل ساده را با تفت دادن کره و آرد و اضافه کردن شیر، نمک و فلفل آماده کنید.",
      "در تابه چرب‌شده لایه سیب‌زمینی، مرغ (و قارچ)، سس سفید و پنیر بچینید.",
      "در تابه را ۱۵ دقیقه با حرارت کم ببندید تا سس قل بزند و پنیر کاملاً آب شود."
    ],
    "stepsEn": [
      "Thinly slice potatoes and par-cook 10 minutes until nearly tender.",
      "Whisk a quick béchamel with butter, 1 tbsp flour, milk, salt, and pepper.",
      "Layer potatoes, cooked chicken (and mushrooms), white sauce, and cheese in an oiled skillet.",
      "Cover and cook on low heat for 15 minutes until bubbly and melted."
    ],
    "chefNote": "پاشیدن کمی جوز هندی یا فلفل سیاه در سس سفید عطر گراتن را فوق‌العاده می‌کند.",
    "chefNoteEn": "A tiny pinch of nutmeg or black pepper elevates the white sauce.",
    "economicTip": "بدون نیاز به فر، یک غذای شیک و مجلسی در تابه.",
    "economicTipEn": "An elegant gratin made entirely on the stovetop.",
    "substitutes": [
      "نسخه گیاهی با قارچ و اسفناج هم فوق‌العاده می‌شود."
    ],
    "substitutesEn": [
      "Make it vegetarian with sautéed mushrooms and spinach."
    ],
    "visualPalette": [
      "#F59E0B",
      "#FEF3C7",
      "#92400E"
    ],
    "dishStyle": "skillet",
    "isVegetarian": false,
    "isStudentFriendly": false,
    "isKidFriendly": true
  },
  {
    "id": 101,
    "name": "خوراک لوبیا سبز و هویج (رژیمی)",
    "nameEn": "Braised Green Beans, Carrots & Potato",
    "category": "خوراک‌های سنتی",
    "categoryEn": "Traditional Persian",
    "mainIngredients": [
      "لوبیا",
      "هویج",
      "سیب‌زمینی",
      "پیاز",
      "رب"
    ],
    "optionalIngredients": [
      "روغن",
      "گوجه",
      "مرغ"
    ],
    "timeMinutes": 45,
    "prepMinutes": 10,
    "cookMinutes": 35,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 3,
    "servingWeightGrams": 280,
    "customUnit": {
      "id": "ladle",
      "labelFa": "هر ملاقه خورشت (۱۲۰ گرم)",
      "labelEn": "Per Ladle (120g)",
      "grams": 120
    },
    "nutritionPer100g": {
      "calories": 96,
      "protein": 3.2,
      "carbs": 14.4,
      "fat": 2.9,
      "fiber": 4.1
    },
    "ingredients": [
      {
        "name": "لوبیا سبز",
        "nameEn": "Green Beans",
        "amount": "300 گرم",
        "amountEn": "300g"
      },
      {
        "name": "هویج",
        "nameEn": "Carrots",
        "amount": "2 عدد",
        "amountEn": "2 medium"
      },
      {
        "name": "سیب‌زمینی",
        "nameEn": "Potato",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "1.5 قاشق غذاخوری",
        "amountEn": "1.5 tbsp"
      }
    ],
    "steps": [
      "پیاز نگینی را در روغن و زردچوبه تفت دهید و رب را سرخ کنید.",
      "لوبیا سبز خردشده، هویج حلقه‌ای و سیب‌زمینی مکعبی را اضافه کرده ۵ دقیقه تفت دهید.",
      "۱.۵ لیوان آب جوش، نمک، فلفل و آبلیمو اضافه کرده و ۲۵ دقیقه با در بسته بپزید تا سبزیجات نرم و سس غلیظ شود."
    ],
    "stepsEn": [
      "Sauté onion and turmeric in oil, then bloom tomato paste.",
      "Add trimmed green beans, sliced carrots, and cubed potato; sauté 5 minutes.",
      "Pour in 1.5 cups boiling water, salt, pepper, and lemon juice; simmer covered 25 minutes."
    ],
    "chefNote": "بسیار سبک، کم‌کالری و سرشار از فیبر و ویتامین.",
    "chefNoteEn": "Light, low-calorie, and bursting with fiber and vitamins.",
    "economicTip": "بسیار ارزان و هم به عنوان غذای اصلی گیاهی و هم دورچین مرغ عالی است.",
    "economicTipEn": "Super affordable as either a vegan main or a vibrant side dish.",
    "substitutes": [
      "می‌توانید ۲۰۰ گرم مرغ یا گوشت قلقلی هم به آن اضافه کنید."
    ],
    "substitutesEn": [
      "Add diced chicken or mini meatballs for extra protein."
    ],
    "visualPalette": [
      "#16A34A",
      "#EA580C",
      "#DC2626"
    ],
    "dishStyle": "stew",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 102,
    "name": "املت اسفناج و پنیر صبحانه",
    "nameEn": "Spinach & Feta Breakfast Omelette",
    "category": "تخم‌مرغی و سریع",
    "categoryEn": "Eggs & Quick Skillets",
    "mainIngredients": [
      "تخم‌مرغ",
      "اسفناج",
      "پنیر",
      "روغن"
    ],
    "optionalIngredients": [
      "کره",
      "نان",
      "سیر"
    ],
    "timeMinutes": 15,
    "prepMinutes": 5,
    "cookMinutes": 10,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 1,
    "servingWeightGrams": 190,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 162,
      "protein": 11.8,
      "carbs": 3.1,
      "fat": 11.4,
      "fiber": 1.4
    },
    "ingredients": [
      {
        "name": "تخم‌مرغ",
        "nameEn": "Eggs",
        "amount": "2 عدد",
        "amountEn": "2 eggs"
      },
      {
        "name": "اسفناج",
        "nameEn": "Fresh Spinach",
        "amount": "1 پیمانه",
        "amountEn": "1 cup"
      },
      {
        "name": "پنیر سفید",
        "nameEn": "Feta Cheese",
        "amount": "30 گرم",
        "amountEn": "30g"
      },
      {
        "name": "روغن یا کره",
        "nameEn": "Oil or Butter",
        "amount": "1 قاشق غذاخوری",
        "amountEn": "1 tbsp"
      }
    ],
    "steps": [
      "اسفناج خردشده را ۲ دقیقه در کره یا روغن تفت دهید تا نرم شود.",
      "تخم‌مرغ‌های زده‌شده با فلفل سیاه را روی اسفناج بریزید (نمک کم بزنید چون پنیر شور است).",
      "پنیر خردشده را رویش بریزید، در تابه را ۲ دقیقه ببندید و سپس تا کرده سرو کنید."
    ],
    "stepsEn": [
      "Wilt chopped spinach in butter or oil for 2 minutes.",
      "Pour beaten eggs with black pepper over the spinach (go light on salt since feta is salty).",
      "Sprinkle crumbled feta on top, cover 2 minutes until set, fold, and serve."
    ],
    "chefNote": "یک صبحانه سریع، کم‌کربوهیدرات و سرشار از کلسیم و آهن.",
    "chefNoteEn": "Fast, low-carb breakfast packed with calcium and iron.",
    "economicTip": "در ۱۲ دقیقه آماده می‌شود.",
    "economicTipEn": "Ready in 12 minutes.",
    "substitutes": [
      "می‌توانید ۱ حبه سیر رنده‌شده هم به اسفناج بزنید."
    ],
    "substitutesEn": [
      "Add a tiny bit of minced garlic while wilting the spinach."
    ],
    "visualPalette": [
      "#16A34A",
      "#FACC15",
      "#FFFFFF"
    ],
    "dishStyle": "skillet",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": true
  },
  {
    "id": 103,
    "name": "خوراک نخود و قارچ (تند و گیاهی)",
    "nameEn": "Spiced Chickpea & Mushroom Skillet",
    "category": "آش و حبوبات",
    "categoryEn": "Soups, Ash & Legumes",
    "mainIngredients": [
      "نخود",
      "قارچ",
      "پیاز",
      "رب",
      "روغن"
    ],
    "optionalIngredients": [
      "سیر",
      "فلفل دلمه‌ای",
      "نان"
    ],
    "timeMinutes": 30,
    "prepMinutes": 10,
    "cookMinutes": 20,
    "budgetLevel": "خیلی اقتصادی",
    "difficulty": "آسان",
    "baseServings": 2,
    "servingWeightGrams": 260,
    "customUnit": {
      "id": "portion",
      "labelFa": "هر لقمه / نصف تابه (۱۵۰ گرم)",
      "labelEn": "Per Half Skillet (150g)",
      "grams": 150
    },
    "nutritionPer100g": {
      "calories": 136,
      "protein": 7.2,
      "carbs": 16.8,
      "fat": 4.4,
      "fiber": 4.8
    },
    "ingredients": [
      {
        "name": "نخود پخته",
        "nameEn": "Cooked Chickpeas",
        "amount": "1.5 پیمانه",
        "amountEn": "1.5 cups"
      },
      {
        "name": "قارچ",
        "nameEn": "Mushrooms",
        "amount": "200 گرم",
        "amountEn": "200g"
      },
      {
        "name": "پیاز",
        "nameEn": "Onion",
        "amount": "1 عدد",
        "amountEn": "1 medium"
      },
      {
        "name": "رب",
        "nameEn": "Tomato Paste",
        "amount": "1 قاشق غذاخوری",
        "amountEn": "1 tbsp"
      }
    ],
    "steps": [
      "پیاز و سیر را در روغن تفت دهید و قارچ ورقه‌شده را با شعله بالا سرخ کنید.",
      "نخود پخته، رب، زیره، پاپریکا، نمک و نصف استکان آب را اضافه کنید.",
      "۱۰ دقیقه با حرارت ملایم بپزید تا سس غلیظ به خورد نخود و قارچ برود و با نان یا برنج سرو کنید."
    ],
    "stepsEn": [
      "Sauté onion and garlic, then sear sliced mushrooms on high heat until browned.",
      "Stir in cooked chickpeas, tomato paste, cumin, paprika, salt, and 1/4 cup water.",
      "Simmer 10 minutes until glossy and thick; serve with bread or rice."
    ],
    "chefNote": "یک غذای گیاهی پرپروتئین که در ۲۰ دقیقه آماده می‌شود.",
    "chefNoteEn": "High-protein vegan skillet ready in 20 minutes.",
    "economicTip": "ارزان، سالم و فوق‌العاده خوش‌طعم.",
    "economicTipEn": "Affordable, wholesome, and deeply savory.",
    "substitutes": [
      "افزودن کمی اسفناج در ۲ دقیقه آخر ارزش غذایی آن را دوچندان می‌کند."
    ],
    "substitutesEn": [
      "Stir in a handful of spinach during the last 2 minutes."
    ],
    "visualPalette": [
      "#92400E",
      "#EA580C",
      "#F59E0B"
    ],
    "dishStyle": "skillet",
    "isVegetarian": true,
    "isStudentFriendly": true,
    "isKidFriendly": false
  }
];
