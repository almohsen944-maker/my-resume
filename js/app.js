// Helper for localization
function getLocalized(obj, key) {
    const lang = document.documentElement.lang || 'ar'; // Default to Arabic
    if (lang === 'ar' && obj[key + '_ar']) return obj[key + '_ar'];
    return obj[key];
}

async function fetchAndRenderData() {
    try {
        const response = await fetch('/api/data');
        const data = await response.json();

        renderProfile(data.profile);
        renderSkills(data.skills);
        renderProjects(data.projects);
        renderExperience(data.experience);
        renderSettings(data.settings);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

function renderProfile(profile) {
    if (!profile) return;

    // Update hero section
    const heroName = document.getElementById('hero-name');
    const heroTitle = document.getElementById('hero-title');
    const heroBio = document.getElementById('hero-bio');

    if (heroName) heroName.textContent = getLocalized(profile, 'name');
    if (heroTitle) heroTitle.innerHTML = `<span class="text-primary font-bold">${getLocalized(profile, 'title')}</span>`;
    if (heroBio) heroBio.textContent = getLocalized(profile, 'bio');

    // Update Profile Image
    const heroImage = document.getElementById('hero-image');
    if (heroImage) {
        if (profile.image_url) {
            heroImage.src = profile.image_url;
            heroImage.classList.remove('hidden');
        } else {
            heroImage.src = 'https://via.placeholder.com/450';
        }
    }

    // Update contact info
    // Update contact info
    document.querySelectorAll('.profile-email').forEach(el => el.textContent = profile.email || 'john.doe@example.com');
    document.querySelectorAll('.profile-phone').forEach(el => el.textContent = profile.phone || '+1 234 567 890');
    document.querySelectorAll('.profile-location').forEach(el => el.textContent = getLocalized(profile, 'location') || 'San Francisco, CA');

    const footerCopy = document.querySelector('[data-i18n="footer_copy"]');
    if (footerCopy) {
        const name = getLocalized(profile, 'name');
    }

    // Dynamic About Me Content
    const aboutP1 = document.querySelector('[data-i18n="about_p1"]');
    const aboutP2 = document.querySelector('[data-i18n="about_p2"]');
    const aboutText = getLocalized(profile, 'about_text');

    if (aboutP1 && aboutText) {
        aboutP1.innerHTML = aboutText.replace(/\n/g, '<br>');
        if (aboutP2) aboutP2.style.display = 'none'; // Hide second paragraph if using dynamic content
    } else if (aboutP1 && !aboutText) {
        // Fallback to static if no dynamic content, user might clear it
        if (aboutP2) aboutP2.style.display = '';
    }

    // Dynamic Availability Status
    const availabilityP = document.querySelector('[data-i18n="contact_sub"]');
    const availabilityText = getLocalized(profile, 'availability');
    if (availabilityP && availabilityText) {
        availabilityP.textContent = availabilityText;
    }
}

function renderSettings(settings) {
    if (!settings) return;

    // Stats
    const expElement = document.getElementById('stat-exp');
    if (expElement) expElement.textContent = (settings.years_experience || '5') + '+';

    const projElement = document.getElementById('stat-proj');
    if (projElement) projElement.textContent = (settings.projects_count || '50') + '+';

    // Social Links
    ['github', 'linkedin', 'twitter'].forEach(platform => {
        const links = document.querySelectorAll(`a[href*="${platform}.com"], .fab.fa-${platform}${platform === 'linkedin' ? '-in' : ''}`);
        links.forEach(link => {
            const anchor = link.tagName === 'A' ? link : link.closest('a');
            if (anchor && settings[`${platform}_url`]) anchor.href = settings[`${platform}_url`];
        });
    });

    // Default Theme Appearance
    if (!localStorage.getItem('theme') && settings.theme_default) {
        if (settings.theme_default === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
        if (typeof window.updateThemeIcon === 'function') window.updateThemeIcon(settings.theme_default);
    }
}

function renderSkills(skills) {
    const skillsSection = document.querySelector('#skills');
    if (!skillsSection) return;

    const skillCards = skillsSection.querySelectorAll('.glass-card');
    if (skillCards.length < 2) return;

    const devContainer = skillCards[0].querySelector('.flex-wrap');
    const dataContainer = skillCards[1].querySelector('.flex-wrap');

    if (devContainer) devContainer.innerHTML = '';
    if (dataContainer) dataContainer.innerHTML = '';

    skills.forEach(skill => {
        const span = document.createElement('span');
        span.className = 'px-4 py-2 rounded-lg bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-primary/20 hover:border-primary/50 hover:text-primary dark:hover:text-white transition-all cursor-default';
        span.textContent = getLocalized(skill, 'name');

        if (skill.category === 'Development') {
            devContainer?.appendChild(span);
        } else {
            dataContainer?.appendChild(span);
        }
    });
}

function renderProjects(projects) {
    const container = document.querySelector('#projects .grid');
    if (!container) return;
    container.innerHTML = '';

    projects.forEach((proj, index) => {
        const delay = (index + 1) * 100;
        // Tags might be stored as "React, Node". For AR tags, if they exist, use them.
        const tagsRaw = getLocalized(proj, 'tags');
        const tags = tagsRaw ? tagsRaw.split(',').map(tag => `<span class="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">${tag.trim()}</span>`).join('') : '';

        const card = document.createElement('article');
        card.className = 'glass-card overflow-hidden group reveal active';
        card.style.transitionDelay = `${delay}ms`;
        const imageContent = proj.image ?
            `<img src="${proj.image}" alt="${getLocalized(proj, 'title')}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">` :
            `<div class="absolute inset-0 flex items-center justify-center text-slate-600 bg-slate-200 dark:bg-slate-900 group-hover:scale-105 transition-transform duration-500">
                <i class="fas fa-project-diagram text-4xl opacity-20"></i>
            </div>`;

        card.innerHTML = `
            <div class="h-56 bg-gray-100 dark:bg-dark relative overflow-hidden">
                ${imageContent}
                <div class="absolute inset-0 bg-gradient-to-t from-gray-100 dark:from-surface via-transparent to-transparent opacity-80"></div>
            </div>
            <div class="p-6 relative">
                <h3 class="text-xl font-bold mb-2 font-heading text-gray-900 dark:text-white group-hover:text-primary transition-colors">${getLocalized(proj, 'title')}</h3>
                <p class="text-slate-600 dark:text-slate-400 text-sm mb-6 leading-relaxed line-clamp-2">${getLocalized(proj, 'description')}</p>
                <div class="flex flex-wrap gap-2 mb-6">
                    ${tags}
                </div>
                <div class="flex gap-4 pt-4 border-t border-gray-200 dark:border-white/5">
                    ${proj.repo_link ? `<a href="${proj.repo_link}" class="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors flex items-center gap-2"><i class="fab fa-github"></i> Code</a>` : ''}
                    ${proj.demo_link ? `<a href="${proj.demo_link}" class="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-primary transition-colors flex items-center gap-2"><i class="fas fa-external-link-alt"></i> Live Demo</a>` : ''}
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function renderExperience(experience) {
    const container = document.querySelector('#experience .max-w-4xl');
    if (!container) return;

    const vLine = '<div class="absolute top-0 bottom-0 start-8 md:start-1/2 w-0.5 bg-gradient-to-b from-primary via-slate-300 dark:via-slate-700 to-transparent"></div>';
    container.innerHTML = vLine;

    experience.forEach((exp, index) => {
        const itemDiv = document.createElement('div');
        // Align items to start (top) instead of center to handle variable heights better
        itemDiv.className = 'mb-12 relative flex flex-col md:flex-row items-start gap-8 group';

        // Use 'title' for role/title column (see migration note: DB column title/title_ar, but passed as role/role_ar)
        // Wait, app.post /api/experience saves 'role' into 'role' column? NO.
        // My INSERT query was: INSERT INTO experience (role, title_ar ...)
        // DB Schema (Step 232 output): "Added title_ar to experience". 
        // Original schema has `role`? Or `title`? 
        // If I assume generic usage: I need to handle obj matching DB response.
        // db.run("SELECT *") returns what?
        // SQLite will return column names. If original table had `role`, and I added `title_ar`, then object has `role` and `title_ar`.
        // So I should map 'role' -> `role` and logic 'AR' -> `title_ar`.

        // Logic for helper: if key is 'role', check 'role_ar'? 
        // My helper checks key + '_ar'. If DB has 'title_ar', then requesting 'title' works if EN column is 'title'.
        // If EN column is 'role', requesting 'role' will check 'role_ar'. 
        // But DB has 'title_ar'. So I need to normalize or request 'title' if I want 'title_ar' to optionally work, OR:
        // Update helper or pass specific ar key?
        // Let's just manually handle experience role since naming is mixed.

        const role = document.documentElement.lang === 'ar' ? (exp.title_ar || exp.role) : exp.role;
        const company = getLocalized(exp, 'company');
        const duration = document.documentElement.lang === 'ar' ? (exp.date_ar || exp.duration || exp.date) : (exp.duration || exp.date);
        const description = getLocalized(exp, 'description');
        const containerClass = index % 2 === 0 ? 'md:text-end order-2 md:order-1 ps-20 md:ps-0 md:pe-12' : 'order-2 md:order-3 ps-20 md:ps-12';
        const dotOrder = index % 2 === 0 ? 'order-1 md:order-2' : 'order-1 md:order-2';

        // Fix for light mode text colors: text-white -> text-gray-900 dark:text-white
        // Fix for company text: text-slate-400 -> text-slate-600 dark:text-slate-400
        const html = `
            <div class="md:w-1/2 ${containerClass}">
                <div class="glass-card p-6 md:p-8 hover:-translate-y-1 transition-transform">
                    <span class="text-primary text-sm font-bold mb-2 block">${duration}</span>
                    <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-1">${role}</h3>
                    <h4 class="text-slate-600 dark:text-slate-400 mb-3 text-sm">${company}</h4>
                    <p class="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">${description}</p>
                    ${exp.id ? `<button onclick="deleteExperience(${exp.id})" class="text-red-500 hover:text-red-700 text-xs mt-2"><i class="fas fa-trash"></i></button>` : ''}
                </div>
            </div>
            <div class="absolute top-6 md:top-8 start-8 md:start-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-200 dark:bg-dark border-[3px] border-primary shadow-[0_0_0_4px_rgba(37,99,235,0.2)] z-10 group-hover:scale-125 transition-transform ${dotOrder}"></div>
            <div class="md:w-1/2 ${index % 2 === 0 ? 'order-3' : 'order-3 md:order-1'}"></div>
        `;
        itemDiv.innerHTML = html;
        container.appendChild(itemDiv);
    });
}

document.addEventListener('DOMContentLoaded', fetchAndRenderData);

// Export for other scripts (like theme/lang toggle)
window.renderDynamicContent = fetchAndRenderData;

// Listen for custom event if script.js dispatches it
window.addEventListener('languageChanged', fetchAndRenderData);


