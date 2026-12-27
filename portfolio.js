window.PROJECT_DETAILS = {
  title: 'موقع شخصي متكامل (Portfolio)',
  badge: 'LIVE',
  category: 'موقع شخصي · Portfolio & Case Studies',
  client: 'هوية مطور مستقل',
  year: '2026',
  duration: '—',
  type: 'Personal Portfolio',
  role: 'Front-End Developer',
  frameUrl: 'Mahmoud Shahat · Portfolio',
  liveLabel: 'معاينة الموقع',
  liveUrl: 'https://albdrawymhmwd92-pixel.github.io/portfolio2/',
  githubUrl: 'https://github.com/albdrawymhmwd92-pixel/portfolio2.git',
  subtitle:
    'موقع شخصي ثنائي اللغة لعرض المهارات التقنية ودراسات الحالة وصفحات المشاريع المستقلة.',
  kpis: [
    { label: 'اللغات', value: 'AR / EN', accent: 'text-emerald-400' },
    { label: 'المحتوى', value: 'Skills', accent: 'text-[#38BDF8]' },
    { label: 'دراسات الحالة', value: 'Case Studies', accent: 'text-[#FF5A4F]' },
    { label: 'المشاريع', value: 'Project Pages', accent: 'text-[#22C3E6]' }
  ],
  gallery: [
    { label: 'الواجهة الرئيسية للموقع الشخصي', url: 'image/portfolio.png' },
    { label: 'الواجهة الرئيسية للموقع الشخصي', url: 'image/portfolio2.png' },
    { label: 'قسم المهارات ', url: 'image/portfolio3.png' },
    { label: 'قسم المشاريع', url: 'image/portfolio4.png' },
  ],
  highlights: [
    'موقع شخصي ثنائي اللغة لعرض المهارات التقنية.',
    'عرض دراسات الحالة وصفحات المشاريع المستقلة.'
  ],
  challenges: [
    {
      challenge: 'عرض المحتوى العربي والإنجليزي مع دعم اتجاهي RTL و LTR.',
      solution: 'تنسيق صفحات الموقع بما يناسب اتجاه كل لغة.'
    }
  ],
  deliverables: [
    'واجهة موقع شخصي ثنائية اللغة',
    'عرض المهارات التقنية',
    'دراسات حالة وصفحات للمشاريع'
  ],
  stack: [
    { name: 'HTML5', border: 'border-[#E34F26]/40', text: 'text-[#FF784F]', bg: 'bg-[#E34F26]/10' },
    { name: 'CSS', border: 'border-[#1572B6]/40', text: 'text-[#60A5FA]', bg: 'bg-[#1572B6]/10' },
    { name: 'JavaScript', border: 'border-[#F7DF1E]/40', text: 'text-[#F7DF1E]', bg: 'bg-[#F7DF1E]/10' }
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
