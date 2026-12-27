window.PROJECT_DETAILS = {
  title: 'منصة متجر إلكتروني متكاملة',
  badge: 'LIVE',
  category: 'تجارة إلكترونية · E-Commerce Platform',
  client: 'قطاع التجزئة والمنتجات الرقمية',
  year: '2026',
  duration: '6 أسابيع',
  type: 'E-Commerce Platform',
  role: 'Full-Stack & Laravel Developer',
  frameUrl: 'store.nextcart-demo.app',
  liveLabel: 'معاينة المتجر',
  liveUrl: 'https://e-commerc.free.nf/',
  githubUrl: 'https://github.com/albdrawymhmwd92-pixel/e-commerce.git',
  subtitle:
    'متجر إلكتروني متكامل يدعم السلة الديناميكية، كوبونات الخصم، بوابات الدفع، تتبع الشحن، ولوحة تحكم لإدارة المنتجات والطلبات والمخزون.',
  kpis: [
    { label: 'الكتالوج والسلة', value: 'CRUD + SKU', accent: 'text-emerald-400' },
    { label: 'إتمام الطلب', value: 'Checkout Flow', accent: 'text-[#38BDF8]' },
    { label: 'إدارة المخزون', value: 'Stock Sync', accent: 'text-[#FF5A4F]' },
    { label: 'واجهة الاستخدام', value: 'AR / EN RTL', accent: 'text-[#22C3E6]' }
  ],
  gallery: [
    { label: 'واجهة المتجر الرئيسية', url: 'image/image.1.png' },
    { label: 'صفحة المتجر والمنتجات', url: 'image/e-commerce2.png' },
    { label: 'سله المشتريات ', url: 'image/e-commerce3.png' },
    { label: 'قائمه المفضلة', url: 'image/e-commerce4.png' },
    { label: 'تسجيل الدخول ', url: 'image/e-commerce5.png' },
    { label: 'صفحه طلبات المتجر ', url: 'image/e-commerce6.png' },
    { label: 'لوحة التحكم', url: 'image/e-commerce7.png' },
  ],
  highlights: [
    'إدارة متغيرات المنتجات (المقاسات، الألوان، الباركود، والمخزون) داخل هيكل MySQL مرن مع فهارس بحث سريعة.',
    'سلة تسوق هجينة تحفظ عناصر الزوار مؤقتاً وتدمجها تلقائياً مع حساب العميل عند إتمام الطلب.',
    'نظام طلبات يدعم الفواتير الإلكترونية، كوبونات الخصم، وتحديث حالات الشحن مع إشعارات تلقائية.',
    'لوحة تحكم متكاملة لمراقبة المبيعات، تنبيهات نفاد الكمية، وإدارة الصلاحيات.'
  ],
  challenges: [
    {
      challenge: 'نفاد الكمية أو تعارض الطلبات أثناء مواسم التخفيضات.',
      solution: 'تطبيق Database Transactions وقفل الصفوف أثناء تأكيد الطلب لضمان دقة المخزون.'
    },
    {
      challenge: 'بطء تحميل صفحات الأقسام التي تحتوي على صور ومتغيرات متعددة.',
      solution: 'استخدام Eager Loading وتخزين مؤقت للكتالوج مع تحويل الصور إلى WebP.'
    }
  ],
  deliverables: [
    'تصميم قاعدة بيانات MySQL مع فهارس بحث',
    'واجهة متجر متجاوبة + سلة وCheckout',
    'لوحة تحكم للمخزون والطلبات والصلاحيات'
  ],
  stack: [
    { name: 'HTML5', border: 'border-[#E34F26]/40', text: 'text-[#FF784F]', bg: 'bg-[#E34F26]/10' },
    { name: 'CSS', border: 'border-[#1572B6]/40', text: 'text-[#60A5FA]', bg: 'bg-[#1572B6]/10' },
    { name: 'JavaScript', border: 'border-[#F7DF1E]/40', text: 'text-[#F7DF1E]', bg: 'bg-[#F7DF1E]/10' },
    { name: 'PHP', border: 'border-[#777BB4]/45', text: 'text-[#9499D6]', bg: 'bg-[#777BB4]/10' },
    { name: 'Laravel', border: 'border-[#FF2D20]/45', text: 'text-[#FF5A4F]', bg: 'bg-[#FF2D20]/10' },
    { name: 'MySQL', border: 'border-[#00A8CC]/45', text: 'text-[#22C3E6]', bg: 'bg-[#00A8CC]/10' },
  ]
};

const PROJECT = window.PROJECT_DETAILS;

(function initProjectDetailsPage() {
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  document.title = `تفاصيل المشروع — ${PROJECT.title}`;
  setText('breadcrumbTitle', PROJECT.title);
  setText('projectBadge', PROJECT.badge);
  setText('projectCategory', PROJECT.category);
  setText('projectYear', PROJECT.year);
  setText('projectTitle', PROJECT.title);
  setText('projectSubtitle', PROJECT.subtitle);
  setText('frameUrl', PROJECT.frameUrl);
  setText('metaRole', PROJECT.role);
  setText('metaClient', PROJECT.client);
  setText('metaYear', PROJECT.year);
  setText('metaDuration', PROJECT.duration);
  setText('metaType', PROJECT.type);

  ['heroLiveBtn', 'sideLiveBtn'].forEach(id => {
    const link = document.getElementById(id);
    if (link) link.href = PROJECT.liveUrl;
  });
  const liveButtonLabel = document.querySelector('#heroLiveBtn span');
  if (liveButtonLabel) liveButtonLabel.textContent = PROJECT.liveLabel;
  ['heroGithubBtn', 'sideGithubBtn'].forEach(id => {
    const link = document.getElementById(id);
    if (link) link.href = PROJECT.githubUrl;
  });

  const kpiGrid = document.getElementById('kpiGrid');
  if (kpiGrid) {
    kpiGrid.innerHTML = PROJECT.kpis.map(kpi => `
      <div class="rounded-xl bg-[#070B14]/80 border border-[#1E293B] p-4">
        <div class="text-xs text-slate-400 mb-1">${kpi.label}</div>
        <div class="font-mono text-sm sm:text-base font-bold ${kpi.accent}">${kpi.value}</div>
      </div>
    `).join('');
  }

  const renderItems = (id, items, template) => {
    const container = document.getElementById(id);
    if (container) container.innerHTML = items.map(template).join('');
  };

  renderItems('heroStackPills', PROJECT.stack, stack => `
    <span class="px-2.5 py-1 rounded-lg text-xs font-mono border ${stack.border} ${stack.text} ${stack.bg}">
      ${stack.name}
    </span>
  `);
  renderItems('stackPills', PROJECT.stack, stack => `
    <span class="px-2.5 py-1 rounded-lg text-xs font-mono border ${stack.border} ${stack.text} ${stack.bg}">
      ${stack.name}
    </span>
  `);
  renderItems('highlightsList', PROJECT.highlights, highlight => `
    <li class="flex items-start gap-2.5">
      <i class="fa-solid fa-check text-[#38BDF8] mt-1.5 text-xs shrink-0"></i>
      <span>${highlight}</span>
    </li>
  `);
  renderItems('challengesList', PROJECT.challenges, item => `
    <div class="rounded-xl bg-[#070B14]/80 border border-[#1E293B] p-4 space-y-2">
      <div class="text-xs font-bold text-[#FF5A4F]">التحدي: <span class="text-slate-200 font-normal">${item.challenge}</span></div>
      <div class="text-xs font-bold text-emerald-400">الحل: <span class="text-slate-300 font-normal">${item.solution}</span></div>
    </div>
  `);
  renderItems('deliverablesList', PROJECT.deliverables, deliverable => `
    <li class="flex items-center gap-2">
      <span class="w-1.5 h-1.5 rounded-full bg-[#38BDF8]"></span>
      <span>${deliverable}</span>
    </li>
  `);

  const projectImage = document.getElementById('projectImage');
  const galleryThumbs = document.getElementById('galleryThumbs');
  const slideCounter = document.getElementById('slideCounter');
  const prevButton = document.getElementById('prevSlideBtn');
  const nextButton = document.getElementById('nextSlideBtn');
  const modal = document.getElementById('lightboxModal');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const openLightboxButton = document.getElementById('openLightboxBtn');
  const closeLightboxButton = document.getElementById('closeLightboxBtn');
  let slideIndex = 0;

  const updateGallery = index => {
    slideIndex = (index + PROJECT.gallery.length) % PROJECT.gallery.length;
    const slide = PROJECT.gallery[slideIndex];

    if (projectImage) {
      projectImage.innerHTML = `
        <img
          src="${slide.url}"
          alt="${slide.label}"
          class="w-full h-full object-contain rounded-xl select-none"
        />
      `;
    }
    if (slideCounter) {
      slideCounter.textContent = `${slideIndex + 1} / ${PROJECT.gallery.length}`;
    }
    if (galleryThumbs) {
      Array.from(galleryThumbs.children).forEach((button, index) => {
        button.className = index === slideIndex
          ? 'group relative h-20 rounded-xl overflow-hidden border-2 border-[#38BDF8] bg-[#0F172A]'
          : 'group relative h-20 rounded-xl overflow-hidden border border-[#1E293B] bg-[#0F172A]';
      });
    }
  };

  if (galleryThumbs) {
    galleryThumbs.innerHTML = PROJECT.gallery.map((slide, index) => `
      <button
        type="button"
        data-slide="${index}"
        aria-label="${slide.label}"
        class="group relative h-20 rounded-xl overflow-hidden border border-[#1E293B] bg-[#0F172A]"
      >
        <img src="${slide.url}" alt="${slide.label}" loading="lazy" class="w-full h-full object-cover" />
      </button>
    `).join('');

    galleryThumbs.addEventListener('click', event => {
      const button = event.target.closest('button[data-slide]');
      if (button) updateGallery(Number(button.dataset.slide));
    });
  }

  prevButton?.addEventListener('click', () => updateGallery(slideIndex - 1));
  nextButton?.addEventListener('click', () => updateGallery(slideIndex + 1));
  updateGallery(0);

  const openLightbox = () => {
    const slide = PROJECT.gallery[slideIndex];
    if (!modal || !lightboxImage) return;
    lightboxImage.innerHTML = `
      <img src="${slide.url}" alt="${slide.label}" class="max-h-[85vh] max-w-full w-auto object-contain rounded-lg" />
    `;
    if (lightboxCaption) lightboxCaption.textContent = slide.label;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  };

  const closeLightbox = () => {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  };

  openLightboxButton?.addEventListener('click', openLightbox);
  projectImage?.addEventListener('click', openLightbox);
  projectImage?.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openLightbox();
    }
  });
  closeLightboxButton?.addEventListener('click', closeLightbox);
  modal?.addEventListener('click', event => {
    if (event.target === modal) closeLightbox();
  });
})();
