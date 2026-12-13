<div align="center">

# 🍲 گرسنه | Gorsneh (v2.0)

**با چیزایی که داری، غذا پیدا کن**  
*Bilingual Persian (RTL) &amp; English (LTR) Offline Smart Recipe Recommender &amp; Nutrition Companion*

[![Open Web App](https://img.shields.io/badge/🌐_ورود_به_اپ_وب_(بدون_نصب)-0D6E6E?style=for-the-badge)](https://hiddenpni-maker.github.io/gorsneh/)
[![Recipes 136](https://img.shields.io/badge/Recipes-136%20Iranian%20%26%20Home%20Dishes-D9822B?style=for-the-badge)](#ویژگیهای-کلیدی)
[![React 18 + Vite](https://img.shields.io/badge/React%2018-TypeScript%20%2B%20Tailwind-3178C6?style=for-the-badge&logo=react&logoColor=white)](#tech-stack)

</div>

---

## 🖥️ نمای وب‌اپلیکیشن / Web App Preview

<div align="center">

<img src=".github/assets/gorsneh-web-preview.png" alt="Gorsneh Web App — Recipe Matching & Nutrition Preview" width="900" />

<sub>نمای زنده نسخه وب <strong>گرسنه</strong> روی <a href="https://hiddenpni-maker.github.io/gorsneh/">GitHub Pages</a> — پیشنهاد هوشمند بر اساس مواد موجود، درصد تطابق، کالری هر پرس، تم سنتی ایرانی و دوزبانه</sub>

</div>

---

## ✨ ویژگی‌های کلیدی / Features

### 🇮🇷 فارسی
- **دیتابیس جامع و کاملاً آفلاین (`۱۳۶` غذای ایرانی، محلی و خانگی):** شامل خورشت‌ها، غذاهای محلی ۳۳ منطقه ایران، فست‌فود خانگی، تخم‌مرغی و سریع، گیاهی و دانشجویی بدون نیاز به هوش مصنوعی یا API خارجی.
- **تصاویر اختصاصی غذاها (`۴۰` تصویر آفلاین) + نگاشت تصویر دقیق** برای غذاها همراه با نشان درصد تطابق و کالری هر پرس.
- **جستجو و انتخاب مواد موجود (`۴۴` ماده اولیه در ۳ دسته‌بندی):** پروتئینی و لبنیات، غلات/حبوبات/پایه و سبزیجات/صیفی‌جات.
- **نمودار و جدول ارزش غذایی (`NutritionChart`):** محاسبه کالری، پروتئین، کربوهیدرات، چربی و فیبر به‌ازای هر ۱۰۰ گرم و هر پرس با واحدهای بومی (مانند کفگیر یا ملاقه).
- **فیلترهای هوشمند و ۲۴ نکته روزانه آشپزی:** فیلتر زمان پخت، بودجه، تعداد نفرات (۱ تا ۶ نفر)، تگ‌های گیاهی/دانشجویی/بچه‌پسند، انتخاب تصادفی غذا و نکات روزانه نگهداری مواد.
- **دو تم (تم سنتی ایرانی و مدرن) + دوزبانه (`FA` / `EN`):** همراه با مودال دستور پخت مقیاس‌پذیر، لیست خرید قابل کپی و ذخیره علاقه‌مندی‌ها در `localStorage`.

### 🇬🇧 English Summary
- **100% Offline-First Recipe Engine (`136` Dishes & `40` Dedicated Offline Photos):** Instant ingredient scoring with match percentages, missing-ingredient breakdown, and random meal picker.
- **Nutrition Analytics & Scaling:** Per-100g & per-serving macro charts, serving scaler (1–6 people), copyable shopping list, `24` daily cooking tips, **Traditional Persian & Modern themes**, and **Persian RTL / English LTR** switching.

---

<a name="tech-stack"></a>

## 🛠️ اجرا و ساخت محلی / Local Development

```bash
npm install
npm run dev      # Start Vite dev server
npm run build    # Type-check & build production dist/
```
