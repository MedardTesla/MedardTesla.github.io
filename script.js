// All data is loaded from data.js

// ===== LANGUAGE (EN / FR) =====
const SUPPORTED_LANGS = ['en', 'fr'];
const RESUME_LINK_IDS = ['resume-download', 'sidebar-resume-download'];
let currentLang = detectInitialLanguage();

// Order: ?lang= in the URL, then the visitor's saved choice, then the browser language.
function detectInitialLanguage() {
    const fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (SUPPORTED_LANGS.includes(fromUrl)) return fromUrl;
    try {
        const saved = localStorage.getItem('lang');
        if (SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (e) { /* storage unavailable (private mode) */ }
    return (navigator.language || 'en').toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

// Returns the value for the current language: { en, fr } objects are resolved, plain values pass through.
function tr(value, lang = currentLang) {
    if (value && typeof value === 'object' && !Array.isArray(value)) {
        return value[lang] ?? value.en;
    }
    return value;
}

function ui(key) {
    return UIStrings[currentLang][key] ?? UIStrings.en[key] ?? key;
}

// "Apr 2024" → "avr. 2024", "Present" → "Présent"
function formatDate(dateString) {
    if (dateString === 'Present') return ui('present');
    return dateString.replace(/[A-Z][a-z]{2}/, m => {
        const i = MonthNames.en.indexOf(m);
        return i === -1 ? m : MonthNames[currentLang][i];
    });
}

// Applies the language to the static parts of index.html
function applyStaticTranslations() {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = ui(el.dataset.i18n);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        el.setAttribute('aria-label', ui(el.dataset.i18nAria));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
        el.setAttribute('alt', ui(el.dataset.i18nAlt));
    });
    RESUME_LINK_IDS.forEach(id => {
        const link = document.getElementById(id);
        if (!link) return;
        link.href = `assets/${ResumeFiles[currentLang]}`;
        link.download = ResumeFiles[currentLang];
    });
    updateThemeToggleLabels();
    document.querySelectorAll('.lang-switch').forEach(btn => {
        btn.setAttribute('aria-label', ui('switchLang'));
        btn.setAttribute('title', ui('switchLang'));
        btn.querySelectorAll('[data-lang]').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.lang === currentLang);
        });
    });
}

// ===== THEME (dark / light) =====
// The initial theme is set by the inline script in <head>, before first paint.
function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
}

function updateThemeToggleLabels() {
    const label = ui(currentTheme() === 'light' ? 'themeToDark' : 'themeToLight');
    document.querySelectorAll('.theme-toggle').forEach(btn => {
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);
    });
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try { localStorage.setItem('theme', theme); } catch (e) { /* ignore */ }
    const meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', theme === 'light' ? '#f6f7f9' : '#060709');
    updateThemeToggleLabels();
}

function initializeThemeToggle() {
    document.querySelectorAll('.theme-toggle').forEach(btn => {
        btn.addEventListener('click', () => setTheme(currentTheme() === 'light' ? 'dark' : 'light'));
    });
    updateThemeToggleLabels();
}

function renderContent() {
    applyStaticTranslations();
    renderProjects();
    renderAppearances();
    renderSkills();
    renderAcknowledgements();
    generateExperienceCards();
}

function setLanguage(lang) {
    if (!SUPPORTED_LANGS.includes(lang) || lang === currentLang) return;
    currentLang = lang;
    try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
    const url = new URL(window.location.href);
    if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', lang);
        history.replaceState(null, '', url);
    }
    renderContent();
    restartTypingEffect();
}

function initializeLanguageSwitch() {
    document.querySelectorAll('.lang-switch').forEach(btn => {
        btn.addEventListener('click', () => setLanguage(currentLang === 'en' ? 'fr' : 'en'));
    });
}

// DOM Content Loaded Event
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    applyStaticTranslations();
    initializeLanguageSwitch();
    initializeThemeToggle();
    renderProjects();
    renderAppearances();
    renderSkills();
    renderAcknowledgements();
    hideEmptySections();
    initializeSidebar();
    initializeIDETabs();
    initializeMobileSidebar();
    initializeScrollObserver();
    initializeAnimations();
    initializeResumeDownload();
    initializeExperience();
    initializeKeyboardNavigation();
    initializeTypingEffect();
}

// ===== SIDEBAR =====
function initializeSidebar() {
    const sidebarLinks = document.querySelectorAll('.tree-child[data-section]');

    sidebarLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            scrollToSection(sectionId);
            setActiveSidebarItem(sectionId);
            setActiveTab(sectionId);

            // Close sidebar on mobile
            if (window.innerWidth < 1024) {
                closeMobileSidebar();
            }
        });
    });
}

function setActiveSidebarItem(sectionId) {
    document.querySelectorAll('.tree-child').forEach(item => {
        item.classList.remove('active');
    });
    const active = document.querySelector(`.tree-child[data-section="${sectionId}"]`);
    if (active) active.classList.add('active');
}

// ===== FOLDER TOGGLE =====
function toggleFolder(folderId) {
    const children = document.getElementById(folderId);
    if (!children) return;

    const chevronId = folderId.replace('-folder', '-chevron');
    const chevron = document.getElementById(chevronId);

    const isOpen = children.classList.toggle('open');
    const header = document.querySelector(`[aria-controls="${folderId}"]`);
    if (header) header.setAttribute('aria-expanded', String(isOpen));
    if (chevron) {
        chevron.classList.toggle('open');
    }
}

// ===== TAB BAR =====
function initializeIDETabs() {
    const tabs = document.querySelectorAll('.ide-tab[data-section]');

    tabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionId = this.getAttribute('data-section');
            scrollToSection(sectionId);
            setActiveTab(sectionId);
            setActiveSidebarItem(sectionId);
        });
    });
}

function setActiveTab(sectionId) {
    document.querySelectorAll('.ide-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    const active = document.querySelector(`.ide-tab[data-section="${sectionId}"]`);
    if (active) {
        active.classList.add('active');
        // Scroll tab into view in the tab bar
        active.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    }
}

// ===== SCROLL TO SECTION =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const content = document.getElementById('main-content');
    if (section && content) {
        const offsetTop = Math.max(0, section.offsetTop - 32);
        content.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
}

// ===== SCROLL OBSERVER (sync active state on scroll) =====
function initializeScrollObserver() {
    const content = document.getElementById('main-content');
    if (!content) return;

    const sections = Array.from(document.querySelectorAll('section[id]'));

    function getActiveSection() {
        const triggerPoint = content.scrollTop + content.clientHeight * 0.3;
        let active = sections[0];
        for (const section of sections) {
            if (section.offsetTop <= triggerPoint) active = section;
        }
        return active;
    }

    function updateActiveSection() {
        const active = getActiveSection();
        if (!active) return;
        const id = active.id;
        setActiveSidebarItem(id);
        setActiveTab(id);
        const mobileTitle = document.querySelector('.mobile-header-title');
        if (mobileTitle) mobileTitle.textContent = `minlekib_db / ${id}.sql`;
    }

    content.addEventListener('scroll', updateActiveSection, { passive: true });
    updateActiveSection();
}

// ===== MOBILE SIDEBAR =====
function initializeMobileSidebar() {
    const hamburger = document.getElementById('mobile-hamburger');
    const sidebar = document.getElementById('ide-sidebar');
    const overlay = document.getElementById('sidebar-overlay');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            if (sidebar.classList.contains('open')) {
                closeMobileSidebar();
            } else {
                openMobileSidebar();
            }
        });
    }

    if (overlay) {
        overlay.addEventListener('click', function() {
            closeMobileSidebar();
        });
    }
}

function openMobileSidebar() {
    const sidebar = document.getElementById('ide-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar.classList.add('open');
    overlay.classList.add('active');
    document.getElementById('mobile-hamburger')?.setAttribute('aria-expanded', 'true');
}

function closeMobileSidebar() {
    const sidebar = document.getElementById('ide-sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    document.getElementById('mobile-hamburger')?.setAttribute('aria-expanded', 'false');
}

// ===== ANIMATIONS =====
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.08,
        rootMargin: '0px 0px -30px 0px',
        root: document.getElementById('main-content'),
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    const elementsToObserve = document.querySelectorAll('.value-item, .episode-card, .experience-card');
    elementsToObserve.forEach(element => {
        element.classList.add('fade-in');
        observer.observe(element);
    });
}

// ===== TYPING EFFECT =====
let typingTimer = null;

function restartTypingEffect() {
    clearTimeout(typingTimer);
    initializeTypingEffect();
}

function initializeTypingEffect() {
    const el = document.getElementById('typed-role');
    if (!el) return;

    const roles = tr(TypingRoles);
    const setTimeout = (fn, ms) => { typingTimer = window.setTimeout(fn, ms); };

    // Respect users who prefer reduced motion: show the first role, no animation
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = roles[0];
        return;
    }
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    const typeSpeed = 80;
    const deleteSpeed = 45;
    const pauseAfterType = 1800;
    const pauseAfterDelete = 400;

    function tick() {
        const currentRole = roles[roleIndex];

        if (!isDeleting) {
            el.textContent = currentRole.slice(0, charIndex + 1);
            charIndex++;
            if (charIndex === currentRole.length) {
                isDeleting = true;
                setTimeout(tick, pauseAfterType);
                return;
            }
            setTimeout(tick, typeSpeed);
        } else {
            el.textContent = currentRole.slice(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                setTimeout(tick, pauseAfterDelete);
                return;
            }
            setTimeout(tick, deleteSpeed);
        }
    }

    tick();
}

// ===== NOTIFICATION =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.setAttribute('role', 'status');
    notification.textContent = message;

    const colors = {
        success: '#23bb7d',
        error:   '#c93200',
        info:    '#1f2227'
    };

    const textColors = {
        success: '#060709',
        error:   '#dadee5',
        info:    '#dadee5'
    };

    notification.style.cssText = `
        position: fixed;
        top: 60px;
        right: 20px;
        padding: 0.75rem 1.25rem;
        border-radius: 0.375rem;
        color: ${textColors[type] || textColors.info};
        font-weight: 600;
        z-index: 10000;
        max-width: 360px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.8rem;
        background: ${colors[type] || colors.info};
        border: 1px solid #1f2227;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;

    document.body.appendChild(notification);
    setTimeout(() => notification.style.transform = 'translateX(0)', 50);
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// ===== KEYBOARD NAVIGATION =====
function initializeKeyboardNavigation() {
    document.addEventListener('keydown', function(e) {
        if (e.altKey && /^[1-9]$/.test(e.key)) {
            const tabs = document.querySelectorAll('.ide-tab[data-section]');
            const tab = tabs[Number(e.key) - 1];
            const sectionId = tab && tab.getAttribute('data-section');
            if (sectionId) {
                e.preventDefault();
                scrollToSection(sectionId);
                setActiveSidebarItem(sectionId);
                setActiveTab(sectionId);
            }
        }

        if (e.key === 'Escape') {
            closeMobileSidebar();
        }
    });
}

// ===== RESUME DOWNLOAD =====
function initializeResumeDownload() {
    RESUME_LINK_IDS.forEach(function(id) {
        const btn = document.getElementById(id);
        if (btn) {
            // The elements are real <a download> links; we only add feedback.
            btn.addEventListener('click', function() {
                showNotification(ui('resumeStarted'), 'success');
            });
        }
    });
}


// ===== EXPERIENCE SECTION =====
function initializeExperience() {
    generateExperienceCards();
    setupExperienceInteractions();
}

function parseMarkdownLinks(text) {
    return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
}

function generateExperienceCards() {
    const timeline = document.getElementById('experience-timeline');
    if (!timeline) return;

    const experienceHTML = ExperiencesData.map((exp, index) => `
        <div class="experience-card${exp.logo ? ' has-logo' : ''}" data-index="${index}" role="button" tabindex="0"
             aria-expanded="false" aria-controls="exp-content-${index}">
            ${exp.logo ? `<img src="${exp.logo}" class="experience-logo" alt="${tr(exp.organization)} logo">` : ''}
            <div class="experience-header">
                <div class="experience-meta">
                    <div class="experience-title">
                        <h3>${tr(exp.organization)}</h3>
                        <h4>${tr(exp.role)}</h4>
                    </div>
                    <div class="experience-dates">
                        <span class="date-full">${formatDate(exp.from_date)} – ${formatDate(exp.to_date)}</span>
                        <span class="date-mobile">${formatDate(exp.from_date)} – ${formatDate(exp.to_date)}</span>
                    </div>
                </div>
            </div>
            <div class="experience-content" id="exp-content-${index}">
                <div class="experience-content-inner">
                    <div class="experience-description">${[].concat(tr(exp.description)).map(line => `<div class="experience-bullet">${parseMarkdownLinks(line)}</div>`).join('')}</div>
                </div>
            </div>
        </div>
    `).join('');

    const expanded = new Set(
        Array.from(timeline.querySelectorAll('.experience-card.expanded')).map(c => c.dataset.index)
    );
    timeline.innerHTML = experienceHTML;
    expanded.forEach(i => {
        const card = timeline.querySelector(`.experience-card[data-index="${i}"]`);
        if (card) {
            card.classList.add('expanded');
            card.setAttribute('aria-expanded', 'true');
        }
    });
}

function setupExperienceInteractions() {
    const timeline = document.getElementById('experience-timeline');
    if (!timeline) return;

    timeline.addEventListener('click', function(e) {
        if (e.target.closest('a')) return;
        const card = e.target.closest('.experience-card');
        if (card) toggleExperienceCard.call(card, e);
    });

    timeline.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            const card = e.target.closest('.experience-card');
            if (card) {
                e.preventDefault();
                toggleExperienceCard.call(card, e);
            }
        }
    });
}

function toggleExperienceCard() {
    const card = this;
    const isExpanded = card.classList.contains('expanded');
    card.classList.toggle('expanded');
    card.setAttribute('aria-expanded', String(!isExpanded));
}

// ===== RENDER FUNCTIONS =====

const _ICONS = {
    github:      `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" stroke="currentColor" stroke-width="2"/></svg>`,
    website:     `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" stroke="currentColor" stroke-width="2"/><polyline points="15,3 21,3 21,9" stroke="currentColor" stroke-width="2"/><line x1="10" y1="14" x2="21" y2="3" stroke="currentColor" stroke-width="2"/></svg>`,
    publication: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" stroke="currentColor" stroke-width="2"/><polyline points="14,2 14,8 20,8" stroke="currentColor" stroke-width="2"/><line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" stroke-width="2"/><line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" stroke-width="2"/></svg>`,
    linkedin:    `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" stroke="currentColor" stroke-width="2"/><rect x="2" y="9" width="4" height="12" stroke="currentColor" stroke-width="2"/><circle cx="4" cy="4" r="2" stroke="currentColor" stroke-width="2"/></svg>`,
    youtube:     `<img src="assets/images/logos/youtube.png" height="16" alt="YouTube" style="display:block;width:auto;" />`,
    spotify:     `<img src="assets/images/logos/spotify.png" height="16" alt="Spotify" style="display:block;width:auto;" />`,
    roblox:      `<img src="assets/images/logos/roblox.png" height="16" alt="Roblox" style="display:block;width:auto;" />`
};

function renderLinks(links) {
    return links.map(link => `
        <a href="${link.url}" class="project-icon-link" target="_blank" rel="noopener noreferrer" data-tooltip="${tr(LINK_TOOLTIPS[link.type]) || link.type}" aria-label="${tr(LINK_TOOLTIPS[link.type]) || link.type}">
            ${_ICONS[link.type] || ''}
        </a>
    `).join('');
}

function renderProjects() {
    const container = document.getElementById('projects-list');
    if (!container) return;

    container.innerHTML = PortfolioData.filter(i => i.type === 'project').map(project => `
        <div class="project-card">
            <div class="project-image">
                ${project.image
                    ? `<img src="${project.image}" alt="${tr(project.title)}" loading="lazy" decoding="async" onerror="this.remove()" />`
                    : ''}
                <span class="project-image-placeholder" aria-hidden="true">
                    <span class="sql-keyword">SELECT</span> * <span class="sql-keyword">FROM</span> ${tr(project.title, 'en').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')};
                </span>
            </div>
            <div class="project-content">
                <h3 class="project-title">${tr(project.title)}</h3>
                <p class="project-description">${tr(project.description)}</p>
                <div class="project-icon-links">
                    ${renderLinks(project.links)}
                </div>
            </div>
        </div>
    `).join('');
}

function renderAppearances() {
    const container = document.getElementById('appearances-list');
    if (!container) return;

    container.innerHTML = PortfolioData.filter(i => i.type === 'appearance').map(item => `
        <div class="appearances-card">
            <div class="appearances-header">
                <div class="appearances-badge" data-badge="${tr(item.badge)}">${tr(item.badge)}</div>
                <h3 class="appearances-title">${tr(item.title)}</h3>
                <p class="appearances-organization">${tr(item.organization)}</p>
            </div>
            <div class="appearances-content">
                <p class="appearances-description">${tr(item.description)}</p>
                ${item.links.length ? `
                <div class="project-icon-links">
                    ${renderLinks(item.links)}
                </div>` : ''}
            </div>
        </div>
    `).join('');
}

function renderSkills() {
    const container = document.getElementById('skills-table-body');
    if (!container) return;

    container.innerHTML = SkillsData.map((row, i) => `
        <div class="skills-result-row">
            <span class="result-row-num">${i + 1}</span>
            <span class="skills-row-category">${tr(row.category)}</span>
            <div class="skills-row-tags">
                ${row.tags.map(tag => `<span class="skill-tag">${tr(tag)}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

function renderAcknowledgements() {
    const container = document.getElementById('ack-table-body');
    if (!container) return;

    container.innerHTML = AcknowledgementsData.map((person, i) => `
        <div class="ack-result-row">
            <span class="result-row-num">${i + 1}</span>
            <a href="${person.url}" class="ack-result-name" target="_blank" rel="noopener noreferrer">${person.name}</a>
        </div>
    `).join('');
}

// ===== HIDE EMPTY SECTIONS =====
// Removes a section (and its tab + sidebar entry) when it has no data,
// so visitors never land on an empty table.
function hideEmptySections() {
    const emptyChecks = {
        appearances: () => !PortfolioData.some(i => i.type === 'appearance'),
        acknowledgements: () => AcknowledgementsData.length === 0,
    };
    Object.entries(emptyChecks).forEach(([id, isEmpty]) => {
        if (!isEmpty()) return;
        document.querySelectorAll(`#${id}, .ide-tab[data-section="${id}"], .tree-child[data-section="${id}"]`)
            .forEach(el => el.remove());
    });
}

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('An error occurred:', e.error);
});
