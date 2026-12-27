window.PROJECT_DETAILS = {
  title: 'موقع مطعم ونظام طلبات',
  badge: 'LIVE',
  category: 'مطاعم · Restaurant Ordering Platform',
  client: 'مطاعم وخدمات توصيل',
  year: '2026',
  duration: '4 أسابيع',
  type: 'Restaurant Ordering Platform',
  role: 'Front-End & UI Developer',
  frameUrl: 'dar-shafra.restaurant',
  liveLabel: 'معاينة المطعم',
  liveUrl: '#preview-frame',
  githubUrl: 'https://github.com/albdrawymhmwd92-pixel/Restaurant.git',
  subtitle:
    'موقع مطعم متكامل يقدّم قائمة طعام تفاعلية، حجز الطاولات، وإدارة مباشرة لطلبات التوصيل والاستلام.',
  kpis: [
    { label: 'القائمة', value: 'Menu + Filters', accent: 'text-emerald-400' },
    { label: 'الحجز', value: 'Table Booking', accent: 'text-[#38BDF8]' },
    { label: 'الطلبات', value: 'Delivery Flow', accent: 'text-[#FF5A4F]' },
    { label: 'الواجهة', value: 'AR / EN RTL', accent: 'text-[#22C3E6]' }
  ],
  gallery: [
    { label: 'الواجهة الرئيسية للمطعم', url: 'image/matam.png' },
    { label: 'الواجهة الرئيسية للمطعم', url: 'image/matam1.png' },
    { label: 'الواجهة الرئيسية للمطعم', url: 'image/matam2.png' },
    { label: 'الواجهة الرئيسية للمطعم', url: 'image/matam3.png' },
    { label: 'لوحه التحكم', url: 'image/matam4.png' },

  ],
  highlights: [
    'واجهة عربية متجاوبة تعرض هوية المطعم والأطباق المميزة بصورة واضحة.',
    'قائمة طعام تفاعلية تسمح بتصفية الأصناف والوصول السريع إلى تفاصيل كل طبق.',
    'نظام طلبات يدعم التوصيل والاستلام مع خطوات واضحة لإتمام الطلب.',
    'مكونات حجز الطاولات والتواصل مصممة لتسهيل التفاعل على الهاتف والحاسب.'
  ],
  challenges: [
    {
      challenge: 'عرض قائمة طويلة من الأصناف دون تعقيد تجربة المستخدم.',
      solution: 'تنظيم الأصناف ضمن تصنيفات واضحة مع تصفية سريعة وتنقل بسيط.'
    },
    {
      challenge: 'الحفاظ على وضوح التصميم واتساقه على شاشات مختلفة.',
      solution: 'بناء واجهة متجاوبة تعتمد تخطيطاً مرناً ومكونات قابلة لإعادة الاستخدام.'
    }
  ],
  deliverables: [
    'واجهة مطعم عربية متجاوبة',
    'قائمة طعام تفاعلية وتصنيفات',
    'حجز طاولات ونظام طلبات توصيل'
  ],
  stack: [
    { name: 'HTML5', border: 'border-[#E34F26]/40', text: 'text-[#FF784F]', bg: 'bg-[#E34F26]/10' },
    { name: 'CSS', border: 'border-[#1572B6]/40', text: 'text-[#60A5FA]', bg: 'bg-[#1572B6]/10' },
    { name: 'JavaScript', border: 'border-[#F7DF1E]/40', text: 'text-[#F7DF1E]', bg: 'bg-[#F7DF1E]/10' },
    { name: 'Laravel', border: 'border-[#FF5A4F]/40', text: 'text-[#FF5A4F]', bg: 'bg-[#FF5A4F]/10' },
    { name: 'PHP', border: 'border-[#777BB4]/40', text: 'text-[#9499D6]', bg: 'bg-[#777BB4]/10' },
    { name: 'SQLite', border: 'border-[#4479A1]/40', text: 'text-[#4479A1]', bg: 'bg-[#4479A1]/10' }
  ]
};

const PROJECT = window.PROJECT_DETAILS;

(function initRestaurantDetailsPage() {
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
  ['heroGithubBtn', 'sideGithubBtn'].forEach(id => {
    const link = document.getElementById(id);
    if (link) link.href = PROJECT.githubUrl;
  });

  const liveLabel = document.querySelector('#heroLiveBtn span');
  if (liveLabel) liveLabel.textContent = PROJECT.liveLabel;

  const renderItems = (id, items, template) => {
    const container = document.getElementById(id);
    if (container) container.innerHTML = items.map(template).join('');
  };

  const kpiGrid = document.getElementById('kpiGrid');
  if (kpiGrid) {
    kpiGrid.innerHTML = PROJECT.kpis.map(kpi => `
      <div class="rounded-xl bg-[#070B14]/80 border border-[#1E293B] p-4">
        <div class="text-xs text-slate-400 mb-1">${kpi.label}</div>
        <div class="font-mono text-sm sm:text-base font-bold ${kpi.accent}">${kpi.value}</div>
      </div>
    `).join('');
  }

  const stackTemplate = stack => `
    <span class="px-2.5 py-1 rounded-lg text-xs font-mono border ${stack.border} ${stack.text} ${stack.bg}">
      ${stack.name}
    </span>
  `;
  renderItems('heroStackPills', PROJECT.stack, stackTemplate);
  renderItems('stackPills', PROJECT.stack, stackTemplate);
  renderItems('highlightsList', PROJECT.highlights, highlight => `
    <li class="flex items-start gap-2.5">
      <i class="fa-solid fa-check text-[#38BDF8] mt-1.5 text-xs shrink-0"></i>
      <span>${highlight}</span>
    </li>
  `);
  renderItems('challengesList', PROJECT.challenges, item => `
    <div class="rounded-xl bg-[#070B14]/80 border border-[#1E293B] p-4 space-y-2">
      <div class="text-xs font-bold text-[#FF5A4F]">التحدي:
        <span class="text-slate-200 font-normal">${item.challenge}</span>
      </div>
      <div class="text-xs font-bold text-emerald-400">الحل:
        <span class="text-slate-300 font-normal">${item.solution}</span>
      </div>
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
  const modal = document.getElementById('lightboxModal');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCaption = document.getElementById('lightboxCaption');
  let slideIndex = 0;

  const updateGallery = index => {
    slideIndex = (index + PROJECT.gallery.length) % PROJECT.gallery.length;
    const slide = PROJECT.gallery[slideIndex];

    if (projectImage) {
      projectImage.innerHTML = `
        <img src="${slide.url}" alt="${slide.label}"
          class="w-full h-full object-contain rounded-xl select-none" />
      `;
    }
    if (slideCounter) slideCounter.textContent = `${slideIndex + 1} / ${PROJECT.gallery.length}`;

    if (galleryThumbs) {
      Array.from(galleryThumbs.children).forEach((button, buttonIndex) => {
        button.className = buttonIndex === slideIndex
          ? 'group relative h-20 rounded-xl overflow-hidden border-2 border-[#38BDF8] bg-[#0F172A]'
          : 'group relative h-20 rounded-xl overflow-hidden border border-[#1E293B] bg-[#0F172A]';
      });
    }
  };

  if (galleryThumbs) {
    galleryThumbs.innerHTML = PROJECT.gallery.map((slide, index) => `
      <button type="button" data-slide="${index}" aria-label="${slide.label}"
        class="group relative h-20 rounded-xl overflow-hidden border border-[#1E293B] bg-[#0F172A]">
        <img src="${slide.url}" alt="${slide.label}" loading="lazy"
          class="w-full h-full object-cover" />
      </button>
    `).join('');

    galleryThumbs.addEventListener('click', event => {
      const button = event.target.closest('button[data-slide]');
      if (button) updateGallery(Number(button.dataset.slide));
    });
  }

  document.getElementById('prevSlideBtn')?.addEventListener('click', () => updateGallery(slideIndex - 1));
  document.getElementById('nextSlideBtn')?.addEventListener('click', () => updateGallery(slideIndex + 1));
  updateGallery(0);

  const closeLightbox = () => {
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  };

  const openLightbox = () => {
    if (!modal || !lightboxImage) return;
    const slide = PROJECT.gallery[slideIndex];
    lightboxImage.innerHTML = `
      <img src="${slide.url}" alt="${slide.label}"
        class="max-h-[85vh] max-w-full w-auto object-contain rounded-lg" />
    `;
    if (lightboxCaption) lightboxCaption.textContent = slide.label;
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  };

  document.getElementById('openLightboxBtn')?.addEventListener('click', openLightbox);
  projectImage?.addEventListener('click', openLightbox);
  projectImage?.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openLightbox();
    }
  });
  document.getElementById('closeLightboxBtn')?.addEventListener('click', closeLightbox);
  modal?.addEventListener('click', event => {
    if (event.target === modal) closeLightbox();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeLightbox();
  });
})();
