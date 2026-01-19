const translations = {
    en: {
        nav_about: "About",
        nav_skills: "Skills",
        nav_projects: "Projects",
        nav_experience: "Experience",
        nav_contact: "Contact",
        nav_home_link: "Landing Page",
        hero_btn_work: "View My Work",
        hero_btn_contact: "Contact Me",
        about_title: "About Me",
        stats_exp: "Years Experience",
        stats_proj: "Projects Completed",
        skills_title: "Technical Skills",
        skills_dev: "Development",
        skills_data: "Data Analysis",
        proj_title: "Featured Projects",
        exp_title: "Experience & Education",
        contact_title: "Get In Touch",
        contact_sub: "I'm currently available for freelance work and full-time opportunities.",
        form_name: "Name",
        form_email: "Email",
        form_msg: "Message",
        form_btn: "Send Message",
        footer_copy: "© 2024 John Doe. All rights reserved."
    },
    ar: {
        nav_about: "من أنا",
        nav_skills: "المهارات",
        nav_projects: "المشاريع",
        nav_experience: "الخبرات",
        nav_contact: "تواصل معي",
        nav_home_link: "صفحة الهبوط",
        hero_btn_work: "شاهد أعمالي",
        hero_btn_contact: "تواصل معي",
        about_title: "نبذة عني",
        stats_exp: "سنوات خبرة",
        stats_proj: "مشروع مكتمل",
        skills_title: "المهارات التقنية",
        skills_dev: "التطوير",
        skills_data: "تحليل البيانات",
        proj_title: "مشاريع مميزة",
        exp_title: "الخبرات والتعليم",
        contact_title: "تواصل معي",
        contact_sub: "متاح حالياً للعمل الحر والفرص بدوام كامل.",
        form_name: "الاسم",
        form_email: "البريد الإلكتروني",
        form_msg: "الرسالة",
        form_btn: "إرسال الرسالة",
        footer_copy: "© 2024 جون دو. جميع الحقوق محفوظة."
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.querySelector('#navbar');
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const langBtn = document.getElementById('lang-toggle');
    const htmlEl = document.documentElement;

    // --- Localization Logic ---
    let currentLang = localStorage.getItem('lang') || 'ar'; // Default to Arabic per request
    updateLanguage(currentLang);

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            currentLang = currentLang === 'en' ? 'ar' : 'en';
            localStorage.setItem('lang', currentLang);
            updateLanguage(currentLang);
        });
    }

    function updateLanguage(lang) {
        const dir = lang === 'ar' ? 'rtl' : 'ltr';
        htmlEl.setAttribute('dir', dir);
        htmlEl.setAttribute('lang', lang);

        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[lang][key]) {
                // If it has HTML tags inside (like in About section), use innerHTML
                if (key === 'about_p1' || key === 'about_p2') {
                    el.innerHTML = translations[lang][key];
                } else {
                    el.innerText = translations[lang][key];
                }
            }
        });

        // Update Placeholder Attributes
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[lang][key]) {
                el.placeholder = translations[lang][key];
            }
        });

        if (langBtn) {
            langBtn.innerText = lang === 'ar' ? 'English' : 'العربية';
        }

        // Notify other scripts (like app.js) that language has changed
        window.dispatchEvent(new Event('languageChanged'));
    }


    // --- UI Logic (Navbar, Reveal, Mobile Menu) ---
    function initUI() {
        const navbar = document.querySelector('#navbar');
        const menuToggle = document.querySelector('.menu-toggle');
        const navLinks = document.querySelector('.nav-links'); // Defines the UL
        const navOverlay = document.querySelector('.nav-overlay');
        const closeBtn = document.querySelector('.nav-links button.absolute'); // The X button inside nav-links

        // Navbar Scroll Effect
        const updateNavbar = () => {
            if (window.scrollY > 20) {
                navbar.classList.add('bg-white/80', 'dark:bg-dark/80', 'backdrop-blur-lg', 'border-gray-200', 'dark:border-white/5', 'shadow-lg');
                navbar.classList.remove('py-4', 'border-transparent');
                navbar.classList.add('py-3', 'border-b');
            } else {
                navbar.classList.remove('bg-white/80', 'dark:bg-dark/80', 'backdrop-blur-lg', 'border-gray-200', 'dark:border-white/5', 'shadow-lg', 'border-b');
                navbar.classList.add('py-4', 'border-transparent');
                navbar.classList.remove('py-3');
            }
        };
        window.addEventListener('scroll', updateNavbar);
        updateNavbar();

        // Scroll Reveal Animation
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

        // Mobile Menu Logic
        const toggleMenu = (show) => {
            if (show) {
                navLinks.classList.remove('translate-x-full', 'rtl:-translate-x-full');
                navLinks.classList.add('translate-x-0', 'rtl:translate-x-0');
                navOverlay.classList.remove('opacity-0', 'pointer-events-none');
                document.body.style.overflow = 'hidden';
            } else {
                navLinks.classList.remove('translate-x-0', 'rtl:translate-x-0');
                navLinks.classList.add('translate-x-full', 'rtl:-translate-x-full');
                navOverlay.classList.add('opacity-0', 'pointer-events-none');
                document.body.style.overflow = '';
            }
        };

        if (menuToggle) menuToggle.addEventListener('click', () => toggleMenu(true));
        if (closeBtn) closeBtn.addEventListener('click', () => toggleMenu(false));
        if (navOverlay) navOverlay.addEventListener('click', () => toggleMenu(false));

        // Close on link click
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => toggleMenu(false));
        });
    }

    initUI();
});
