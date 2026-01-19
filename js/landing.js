const translations = {
    en: {
        nav_home: "Home",
        nav_features: "Features",
        nav_testimonials: "Testimonials",
        nav_pricing: "Pricing",
        nav_cta: "Get Started",
        hero_title: "Build Faster with ",
        hero_title_span: "Smart Tools",
        hero_desc: "The all-in-one platform designed to help you scale your business, analyze data, and reach more customers effortlessly.",
        hero_btn_primary: "Start Free Trial",
        hero_btn_secondary: "Watch Demo",
        feat_title: "Why Choose Us?",
        feat_desc: "Everything you need to succeed in one place.",
        feat_1_title: "Real-time Analytics",
        feat_1_desc: "Monitor your data as it happens with our advanced dashboard.",
        feat_2_title: "Global Scale",
        feat_2_desc: "Reach customers worldwide with our low-latency infrastructure.",
        feat_3_title: "Secure & Reliable",
        feat_3_desc: "Enterprise-grade security to keep your data safe 24/7.",
        cta_title: "Ready to Transform Your Business?",
        cta_btn: "Join Now",
        footer_copy: "© 2024 TechProduct. All rights reserved."
    },
    ar: {
        nav_home: "الرئيسية",
        nav_features: "المميزات",
        nav_testimonials: "آراء العملاء",
        nav_pricing: "الأسعار",
        nav_cta: "ابدأ الآن",
        hero_title: "ابنِ بشكل أسرع مع ",
        hero_title_span: "أدوات ذكية",
        hero_desc: "المنصة الشاملة المصممة لمساعدتك على توسيع عملك، تحليل البيانات، والوصول إلى المزيد من العملاء بكل سهولة.",
        hero_btn_primary: "ابدأ تجربة مجانية",
        hero_btn_secondary: "شاهد العرض",
        feat_title: "لماذا تختارنا؟",
        feat_desc: "كل ما تحتاجه للنجاح في مكان واحد.",
        feat_1_title: "تحليلات فورية",
        feat_1_desc: "راقب بياناتك لحظة بلحظة مع لوحة التحكم المتقدمة لدينا.",
        feat_2_title: "نطاق عالمي",
        feat_2_desc: "صل إلى العملاء في جميع أنحاء العالم بفضل بنيتنا التحتية سريعة الاستجابة.",
        feat_3_title: "أمان وموثوقية",
        feat_3_desc: "أمان بمواصفات عالمية للحفاظ على بياناتك محمية على مدار الساعة.",
        cta_title: "هل أنت مستعد لتغيير عملك؟",
        cta_btn: "انضم الآن",
        footer_copy: "© 2024 TechProduct. جميع الحقوق محفوظة."
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const langBtn = document.getElementById('lang-toggle');
    const htmlEl = document.documentElement;

    // Check saved preference or default to Arabic (request language)
    let currentLang = localStorage.getItem('lang') || 'ar';
    updateLanguage(currentLang);

    langBtn.addEventListener('click', () => {
        currentLang = currentLang === 'en' ? 'ar' : 'en';
        updateLanguage(currentLang);
        localStorage.setItem('lang', currentLang);
    });

    function updateLanguage(lang) {
        // Set Direction
        const dir = lang === 'ar' ? 'rtl' : 'ltr';
        htmlEl.setAttribute('dir', dir);
        htmlEl.setAttribute('lang', lang);

        // Update Text
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                el.innerText = translations[lang][key];
            }
        });

        // Update Button Text
        langBtn.querySelector('span').innerText = lang === 'ar' ? 'English' : 'العربية';

        // Update Icons (Optional, mostly handled by CSS direction but can force specific icon flips here if needed)
    }
});
