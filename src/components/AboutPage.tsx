import React from 'react';
import { UtensilsCrossed, Cpu, ShieldCheck, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  onBackHome: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onBackHome }) => {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="bg-white rounded-2xl border border-stone-200 p-6 sm:p-8 shadow-sm space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
            <UtensilsCrossed className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-stone-900">
              درباره گرسنه
            </h2>
            <p className="text-xs text-stone-500">
              با چیزایی که داری، غذا پیدا کن
            </p>
          </div>
        </div>

        <p className="text-sm sm:text-base text-stone-700 leading-relaxed">
          گرسنه برای وقت‌هایی ساخته شده که نمی‌دونی با مواد داخل خونه چی بپزی.
          این برنامه با یک الگوریتم ساده، غذاهای مناسب با مواد موجود، زمان و
          بودجه‌ات رو پیشنهاد می‌ده.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-emerald-800 font-bold text-sm">
              <Cpu className="w-4 h-4" />
              <span>سریع و بدون نیاز به اینترنت اضافه</span>
            </div>
            <p className="text-xs text-emerald-900/80 leading-relaxed">
              تمام پیشنهادها با دیتابیس داخلی و الگوریتم امتیازدهی در لحظه روی
              دستگاه خودتان محاسبه می‌شوند و به هیچ سرویس خارجی متصل نیستند.
            </p>
          </div>

          <div className="bg-orange-50/70 border border-orange-200 rounded-2xl p-4 space-y-1.5">
            <div className="flex items-center gap-2 text-orange-800 font-bold text-sm">
              <ShieldCheck className="w-4 h-4" />
              <span>حفظ حریم خصوصی</span>
            </div>
            <p className="text-xs text-orange-900/80 leading-relaxed">
              علاقه‌مندی‌های شما فقط در حافظه مرورگر (localStorage) ذخیره
              می‌شود و نیازی به ثبت‌نام یا ورود ندارید.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
            <span>برگشت به صفحه اصلی</span>
          </button>
        </div>
      </div>
    </div>
  );
};
