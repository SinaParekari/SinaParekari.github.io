/* ==========================================================
   Sina Parekari — Bilingual (FA/EN) & Emerald Dark/Light
   ========================================================== */

const TRANSLATIONS = {
  fa: {
    pageTitle: 'سینا پره‌کاری | توسعه‌دهنده بک‌اند Python و Django',
    brandName: 'سینا پره‌کاری',
    navAbout: 'درباره من',
    navWork: 'پروژه‌ها',
    navSkills: 'مهارت‌ها',
    navContact: 'تماس',
    availability: 'آماده همکاری پروژه‌ای و فریلنس',
    heroKicker: 'PYTHON · DJANGO · DRF · POSTGRESQL · DOCKER',
    heroTitle: 'سینا پره‌کاری',
    heroSubtitle:
      'توسعه‌دهنده بک‌اند Python و Django و دانشجوی مهندسی کامپیوتر دانشگاه تبریز — طراحی RESTful APIهای امن، پایگاه‌داده‌های رابطه‌ای بهینه و پیاده‌سازی منطق‌های تجاری پیچیده.',
    ctaPrimary: 'شروع یک پروژه',
    ctaSecondary: 'مشاهده پروژه‌ها',
    metaEduLabel: 'تحصیلات',
    metaEduValue: 'دانشگاه تبریز (ترم ۷)',
    metaFocusLabel: 'تخصص اصلی',
    metaFocusValue: 'Django & DRF',
    metaLangLabel: 'زبان‌ها',
    metaLangValue: 'فارسی · انگلیسی',
    metaModeLabel: 'همکاری',
    metaModeValue: 'دورکاری / فریلنس',
    portraitLocation: 'تبریز، ایران',

    aboutTitle: 'درباره من',
    aboutP1:
      'سینا پره‌کاری، توسعه‌دهنده بک‌اند Python و Django و دانشجوی کارشناسی مهندسی کامپیوتر دانشگاه تبریز (ترم ۷) هستم با تجربه عملی در توسعه RESTful API، طراحی پایگاه‌داده رابطه‌ای و پیاده‌سازی منطق‌های تجاری پیچیده.',
    aboutP2:
      'پلتفرم فول‌استک پیوند (PEYVAND) را برای مدیریت شبکه‌های فروش چندسطحی، فرآیندهای مالی، کیف پول دیجیتال و محاسبه پورسانت‌ها طراحی و توسعه داده‌ام.',
    aboutP3:
      'تمرکز من بر معماری بک‌اند، کدنویسی تمیز، بهینه‌سازی پایگاه‌داده و ساخت اپلیکیشن‌های تحت وب پایدار و قابل نگهداری است.',
    langFa: 'فارسی — زبان مادری',
    langEn: 'انگلیسی — Upper-Intermediate',

    hlEduTitle: 'کارشناسی مهندسی کامپیوتر',
    hlEduDesc: 'دانشگاه تبریز — در حال تحصیل (ترم ۷) با پایه قوی در مهندسی نرم‌افزار و معماری کامپیوتر.',
    hlBackendTitle: 'تخصص در بک‌اند و API',
    hlBackendDesc: 'طراحی سرویس‌های ساختارمند با Django، DRF، Service-Layer، JWT و RBAC.',
    hlQualityTitle: 'کدنویسی تمیز و تراکنش‌های دقیق',
    hlQualityDesc: 'تجربه عملی در پایگاه‌داده رابطه‌ای، تراکنش‌های اتمی و نگهداری بلندمدت کد.',

    srv1Title: 'توسعه بک‌اند و REST API',
    srv1Desc:
      'طراحی و پیاده‌سازی APIهای امن با معماری لایه سرویس، JWT، RBAC و مستندسازی Swagger/OpenAPI با Django REST Framework.',
    srv2Title: 'پایگاه‌داده و فرآیندهای مالی',
    srv2Desc:
      'مدل‌سازی داده‌های رابطه‌ای در PostgreSQL، تراکنش‌های اتمی، اتصال درگاه پرداخت و پیاده‌سازی منطق‌های تجاری دقیق.',
    srv3Title: 'کانتینرسازی و دیپلوی',
    srv3Desc:
      'آماده‌سازی و اجرای سرویس‌ها با Docker، Docker Compose، شبکه و Volume، همراه با پیکربندی Nginx و Gunicorn.',

    workTitle: 'پروژه‌های منتخب',
    filterAll: 'همه',
    filterFullstack: 'فول‌استک',
    filterBackend: 'بک‌اند و API',
    filterHardware: 'معماری و سخت‌افزار',
    viewAllGithub: 'مشاهده همه در GitHub',
    projectLinkLabel: 'مشاهده کد در GitHub',
    featuredBadge: 'پروژه شاخص',
    academicBadge: 'پروژه دانشگاهی',
    academicNote: 'دانشگاه تبریز — شبیه‌سازی و تست‌شده با Verilog HDL',

    skillsTitle: 'مهارت‌های فنی',
    skillLangTitle: 'زبان‌های برنامه‌نویسی',
    lvlAdvanced: 'پیشرفته',
    lvlIntermediate: 'متوسط',
    lvlBasic: 'مقدماتی',
    skillBackendTitle: 'توسعه بک‌اند',
    skillDbTitle: 'پایگاه‌داده',
    tagDbDesign: 'طراحی پایگاه‌داده رابطه‌ای',
    skillDevopsTitle: 'DevOps و دیپلوی',
    skillFrontendToolsTitle: 'فرانت‌اند و ابزارهای توسعه',
    skillHwTitle: 'معماری کامپیوتر و سخت‌افزار',

    contactTitle: 'پروژه‌ای در ذهن دارید؟',
    contactDesc:
      'برای همکاری در پروژه‌های بک‌اند، طراحی RESTful API، سیستم‌های مالی یا استقرار با Docker، خوشحال می‌شوم پیام بدهید یا تماس بگیرید.',
    sendEmail: 'ارسال ایمیل',
    copyEmail: 'کپی کردن ایمیل',
    emailCopied: 'ایمیل با موفقیت کپی شد!',
    labelEmail: 'ایمیل',
    labelPhone: 'تلفن',

    footerText: '© ۱۴۰۵ سینا پره‌کاری — توسعه‌دهنده بک‌اند Python و Django.',
    backToTop: 'بازگشت به بالا ↑',
    themeToggleLight: 'تغییر به تم روشن زمردی',
    themeToggleDark: 'تغییر به تم تیره زمردی',
  },

  en: {
    pageTitle: 'Sina Parekari | Python Backend Developer',
    brandName: 'Sina Parekari',
    navAbout: 'About',
    navWork: 'Projects',
    navSkills: 'Skills',
    navContact: 'Contact',
    availability: 'Available for Freelance Projects',
    heroKicker: 'PYTHON · DJANGO · DRF · POSTGRESQL · DOCKER',
    heroTitle: 'Sina Parekari',
    heroSubtitle:
      'Python Backend Developer & Computer Engineering student at the University of Tabriz — specializing in Django, DRF, RESTful APIs, relational databases, and complex business logic.',
    ctaPrimary: 'Start a Project',
    ctaSecondary: 'View Projects',
    metaEduLabel: 'Education',
    metaEduValue: 'University of Tabriz (Sem. 7)',
    metaFocusLabel: 'Core Focus',
    metaFocusValue: 'Django & DRF',
    metaLangLabel: 'Languages',
    metaLangValue: 'Persian · English',
    metaModeLabel: 'Engagement',
    metaModeValue: 'Remote / Freelance',
    portraitLocation: 'Tabriz, Iran',

    aboutTitle: 'About',
    aboutP1:
      'Python Backend Developer specializing in Django and Django REST Framework, with hands-on experience in developing RESTful APIs, designing relational databases, and implementing complex business logic.',
    aboutP2:
      'Developed PEYVAND, a full-stack network and sales management platform featuring member management, multi-level referral networks, financial workflows, and commission calculation systems.',
    aboutP3:
      'Interested in backend architecture, clean code, database optimization, and building maintainable and reliable web applications. Continuously expanding technical knowledge through practical software engineering projects.',
    langFa: 'Persian — Native',
    langEn: 'English — Upper-Intermediate',

    hlEduTitle: 'B.Sc. in Computer Engineering',
    hlEduDesc: 'University of Tabriz — currently studying (7th semester) with strong CS & systems fundamentals.',
    hlBackendTitle: 'Backend & API Architecture',
    hlBackendDesc: 'Building structured services with Django, DRF, Service-Layer patterns, JWT & RBAC.',
    hlQualityTitle: 'Clean Code & Atomic Workflows',
    hlQualityDesc: 'Hands-on with relational modeling, database transactions, and maintainable web systems.',

    srv1Title: 'Backend & REST API Engineering',
    srv1Desc:
      'Building secure RESTful APIs with service-layer architecture, JWT auth, RBAC permissions, and Swagger/OpenAPI docs using DRF.',
    srv2Title: 'Database & Financial Workflows',
    srv2Desc:
      'Relational PostgreSQL modeling, atomic database transactions, Zibal payment gateway integration, and complex business logic.',
    srv3Title: 'Docker & Deployment Architecture',
    srv3Desc:
      'Containerizing applications with Docker, Docker Compose, networking & volumes, served behind Nginx and Gunicorn.',

    workTitle: 'Selected Projects',
    filterAll: 'All',
    filterFullstack: 'Full-Stack',
    filterBackend: 'Backend & API',
    filterHardware: 'Architecture & Hardware',
    viewAllGithub: 'View all on GitHub',
    projectLinkLabel: 'View Source on GitHub',
    featuredBadge: 'Featured',
    academicBadge: 'Academic Project',
    academicNote: 'University of Tabriz — Simulated & tested in Verilog HDL',

    skillsTitle: 'Technical Skills',
    skillLangTitle: 'Programming Languages',
    lvlAdvanced: 'Advanced',
    lvlIntermediate: 'Intermediate',
    lvlBasic: 'Basic',
    skillBackendTitle: 'Backend Development',
    skillDbTitle: 'Databases',
    tagDbDesign: 'Relational Database Design',
    skillDevopsTitle: 'DevOps & Deployment',
    skillFrontendToolsTitle: 'Frontend & Dev Tools',
    skillHwTitle: 'Architecture & Hardware',

    contactTitle: 'Have a project in mind?',
    contactDesc:
      "If you need a reliable Python/Django backend, custom REST APIs, financial workflow logic, or Dockerized deployment, feel free to reach out.",
    sendEmail: 'Send Email',
    copyEmail: 'Copy Email',
    emailCopied: 'Email copied to clipboard!',
    labelEmail: 'Email',
    labelPhone: 'Phone',

    footerText: '© 2026 Sina Parekari — Python Backend Developer.',
    backToTop: 'Back to top ↑',
    themeToggleLight: 'Switch to Emerald Light theme',
    themeToggleDark: 'Switch to Emerald Dark theme',
  },
};

const PROJECTS_DATA = [
  {
    id: 'peyvand',
    featured: true,
    category: 'fullstack',
    categoryLabel: { fa: 'پلتفرم فول‌استک', en: 'Full-Stack Platform' },
    title: {
      fa: 'PEYVAND — پلتفرم مدیریت شبکه و فروش',
      en: 'PEYVAND — Network & Sales Management Platform',
    },
    desc: {
      fa: 'طراحی و توسعه یک پلتفرم فول‌استک برای مدیریت شبکه‌های فروش چندسطحی، عملیات فروش، روابط اعضا و فرآیندهای مالی.',
      en: 'Designed and developed a full-stack platform for managing multi-level business networks, sales operations, member relationships, and financial workflows.',
    },
    detailGroups: [
      {
        heading: { fa: 'قابلیت‌ها و پیاده‌سازی‌های کلیدی', en: 'Key Features' },
        items: {
          fa: [
            'ثبت‌نام، احراز هویت و گردش کار تایید حساب اعضا',
            'مدیریت شبکه معرفی تک‌سطحی (Unilevel) و ارتباط معرف‌ها',
            'کاتالوگ محصولات، مدیریت مشتریان و پردازش سفارش‌ها',
            'کیف پول دیجیتال، شارژ حساب، درخواست تسویه و اتصال درگاه پرداخت زیبال',
            'محاسبه پورسانت‌ها (Unilevel، Matching Bonus و Rank Bonus) و رتبه‌بندی اعضا',
          ],
          en: [
            'Member registration, authentication, and account approval workflows',
            'Unilevel referral network management and sponsor relationships',
            'Product catalog, customer management, and order processing',
            'Digital wallet, top-up/payout workflows, and Zibal payment gateway integration',
            'Commission engines (Unilevel, Matching Bonus, Rank Bonus) and membership rank evaluation',
          ],
        },
      },
      {
        heading: { fa: 'مهندسی بک‌اند و زیرساخت', en: 'Backend Engineering & Deployment' },
        items: {
          fa: [
            'پیاده‌سازی معماری Service-Layer برای جداسازی منطق تجاری از API Viewها',
            'اعمال تراکنش‌های دیتابیس و عملیات اتمی در جریان‌های مالی',
            'طراحی RESTful API با DRF، احراز هویت JWT و کنترل دسترسی RBAC',
            'مدیریت داده‌های رابطه‌ای با PostgreSQL و Django ORM به صورت ماژولار',
            'کانتینرسازی با Docker و Docker Compose و پیکربندی Nginx و Gunicorn',
          ],
          en: [
            'Service-layer architecture separating business logic from API views',
            'Database transactions and atomic operations for reliable financial workflows',
            'RESTful APIs with DRF, JWT authentication, and RBAC permission management',
            'Modular backend components using PostgreSQL and Django ORM',
            'Containerized with Docker & Docker Compose, deployed with Nginx and Gunicorn',
          ],
        },
      },
    ],
    stack: [
      'Python',
      'Django',
      'DRF',
      'PostgreSQL',
      'React',
      'JavaScript',
      'Tailwind CSS',
      'JWT',
      'Zibal',
      'Docker',
      'Docker Compose',
      'Nginx',
      'Gunicorn',
    ],
    url: 'https://github.com/SinaParekari/peyvand-code',
  },
  {
    id: 'silky',
    featured: false,
    category: 'backend',
    categoryLabel: { fa: 'بک‌اند و API', en: 'Backend & API' },
    title: {
      fa: 'Silky — بک‌اند فروشگاه اینترنتی',
      en: 'Silky — E-commerce Backend',
    },
    desc: {
      fa: 'توسعه بک‌اند یک فروشگاه اینترنتی با ارائه RESTful API برای عملیات اصلی خرید آنلاین و مدیریت داده‌های رابطه‌ای.',
      en: 'Developed an e-commerce backend providing RESTful APIs for core online shopping operations with relational database design.',
    },
    bullets: {
      fa: [
        'مدیریت کاربران، احراز هویت و کنترل دسترسی APIها',
        'مدیریت محصولات و دسته‌بندی‌ها',
        'پیاده‌سازی سبد خرید و مدیریت آدرس‌های کاربران',
        'طراحی پایگاه‌داده رابطه‌ای و کنترل نسخه با Git',
      ],
      en: [
        'User management, authentication, and API authorization',
        'Product catalog and category management',
        'Shopping cart functionality and user address management',
        'Relational database design and Git-based version control',
      ],
    },
    stack: ['Python', 'Django', 'DRF', 'PostgreSQL', 'Git'],
    url: 'https://github.com/SinaParekari/Silky',
  },
  {
    id: 'mips',
    featured: false,
    category: 'hardware',
    categoryLabel: { fa: 'معماری کامپیوتر و سخت‌افزار', en: 'Architecture & Hardware' },
    title: {
      fa: 'طراحی پردازنده MIPS',
      en: 'MIPS Processor Design',
    },
    desc: {
      fa: 'طراحی و پیاده‌سازی معماری‌های پردازنده MIPS در چارچوب دروس مهندسی کامپیوتر دانشگاه تبریز با زبان Verilog HDL.',
      en: 'Designed and implemented MIPS processor architectures as part of Computer Engineering studies at the University of Tabriz using Verilog HDL.',
    },
    bullets: {
      fa: [
        'پیاده‌سازی پردازنده تک‌چرخه‌ای (Single-Cycle Processor)',
        'پیاده‌سازی پردازنده چندچرخه‌ای (Multi-Cycle Processor)',
        'طراحی مسیر داده (Datapath) و واحد کنترل (Control Unit)',
        'شبیه‌سازی و تست عملکرد پردازنده',
      ],
      en: [
        'Single-Cycle Processor implementation',
        'Multi-Cycle Processor implementation',
        'Datapath architecture and Control Unit design',
        'Processor simulation and verification testing',
      ],
    },
    stack: ['Verilog HDL', 'Single-Cycle MIPS', 'Multi-Cycle MIPS', 'Datapath', 'Control Unit'],
    academic: true,
    url: null,
  },
];

const state = {
  lang: document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'fa',
  theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
  filter: 'all',
};

const THEME_META_COLORS = {
  dark: '#040706',
  light: '#f6faf8',
};

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const t = TRANSLATIONS[state.lang];
  const filtered =
    state.filter === 'all'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.category === state.filter);

  grid.innerHTML = filtered
    .map((project) => {
      const badgeHtml = project.featured
        ? `<span class="project-status is-featured mono">★ ${t.featuredBadge}</span>`
        : project.academic
          ? `<span class="project-status mono">${t.academicBadge}</span>`
          : '';

      const detailsHtml = project.detailGroups
        ? `
          <div class="project-details-grid">
            ${project.detailGroups
              .map(
                (group) => `
                <div class="project-subblock">
                  <h4>${group.heading[state.lang]}</h4>
                  <ul class="project-bullets">
                    ${group.items[state.lang].map((item) => `<li>${item}</li>`).join('')}
                  </ul>
                </div>
              `
              )
              .join('')}
          </div>
        `
        : project.bullets
          ? `
          <ul class="project-bullets">
            ${project.bullets[state.lang].map((item) => `<li>${item}</li>`).join('')}
          </ul>
        `
          : '';

      const footerHtml = project.url
        ? `
          <a
            href="${project.url}"
            target="_blank"
            rel="noopener noreferrer"
            class="project-link"
          >
            <span>${t.projectLinkLabel}</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <line x1="7" y1="17" x2="17" y2="7"/>
              <polyline points="7 7 17 7 17 17"/>
            </svg>
          </a>
        `
        : `<span class="project-footer-note">${t.academicNote}</span>`;

      return `
        <article class="project-card card reveal visible ${project.featured ? 'featured' : ''}">
          <div class="project-top">
            <span class="project-category">${project.categoryLabel[state.lang]}</span>
            ${badgeHtml}
          </div>
          <h3 class="project-title">${project.title[state.lang]}</h3>
          <p class="project-desc">${project.desc[state.lang]}</p>
          ${detailsHtml}
          <div class="project-stack">
            ${project.stack.map((tech) => `<span class="stack-chip">${tech}</span>`).join('')}
          </div>
          <div class="project-footer">
            ${footerHtml}
          </div>
        </article>
      `;
    })
    .join('');
}

function applyLanguage(lang) {
  state.lang = lang === 'en' ? 'en' : 'fa';
  const dir = state.lang === 'fa' ? 'rtl' : 'ltr';
  const t = TRANSLATIONS[state.lang];

  document.documentElement.setAttribute('lang', state.lang);
  document.documentElement.setAttribute('dir', dir);
  document.title = t.pageTitle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) {
      el.textContent = t[key];
    }
  });

  document.querySelectorAll('[data-lang-indicator]').forEach((el) => {
    el.classList.toggle('active', el.getAttribute('data-lang-indicator') === state.lang);
  });

  try {
    localStorage.setItem('sp_lang', state.lang);
  } catch (e) {}

  updateThemeToggleLabel();
  renderProjects();
}

function updateThemeToggleLabel() {
  const toggle = document.getElementById('themeToggle');
  if (!toggle) return;
  const t = TRANSLATIONS[state.lang];
  const label = state.theme === 'dark' ? t.themeToggleLight : t.themeToggleDark;
  toggle.setAttribute('aria-label', label);
  toggle.setAttribute('title', label);
}

function applyTheme(theme) {
  state.theme = theme === 'light' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', state.theme);

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', THEME_META_COLORS[state.theme]);
  }

  updateThemeToggleLabel();

  try {
    localStorage.setItem('sp_theme', state.theme);
  } catch (e) {}
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 2400);
}

function initScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  items.forEach((el) => observer.observe(el));
}

function initEvents() {
  const langToggle = document.getElementById('langToggle');
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(state.lang === 'fa' ? 'en' : 'fa');
    });
  }

  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });
  }

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.filter = btn.getAttribute('data-filter');
      renderProjects();
    });
  });

  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = 'sinaparekari@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        showToast(TRANSLATIONS[state.lang].emailCopied);
      } catch (e) {
        const temp = document.createElement('textarea');
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        showToast(TRANSLATIONS[state.lang].emailCopied);
      }
    });
  }

  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');
  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      menuToggle.classList.toggle('open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuToggle.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  applyTheme(state.theme);
  applyLanguage(state.lang);
  initEvents();
  initScrollReveal();
});
