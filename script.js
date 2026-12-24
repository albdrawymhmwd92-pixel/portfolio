
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        cairo: ['Cairo', 'sans-serif'],
                        mono: ['JetBrains Mono', 'monospace'],
                    },
                    colors: {
                        navyBg: '#070B14',
                        cardSurface: '#0F172A',
                        blueBorder: '#1E293B',
                        electricBlue: '#3B82F6',
                        skyHighlight: '#38BDF8',
                    }
                }
            }
        }

        // بيانات المشاريع الأربعة المطلوبة
        const projectsData = [
            {
                id: 1,
                title: "متجر إلكتروني متكامل",
                label: "Laravel & MySQL",
                category: ["laravel"],
                summary: "كتالوج منتجات، بحث وتصفية، دعم اللغتين العربية والإنجليزية، ولوحة تحكم إدارية.",
                details: "متجر إلكتروني متكامل مبني باستخدام Laravel و MySQL. يتيح تصفح كتالوج المنتجات مع إمكانية البحث والتصفية السريعة، ويدعم اللغتين العربية والإنجليزية (AR/EN)، إلى جانب لوحة تحكم إدارية لإدارة المنتجات والأقسام والطلبات.",
                tags: ["Laravel", "MySQL", "Multi-Language", "Admin Dashboard"],
                icon: "fa-cart-shopping"
            },
            {
                id: 2,
                title: "نظام إدارة مكتبة",
                label: "Laravel",
                category: ["laravel"],
                summary: "إضافة وحذف الكتب ولوحة تحكم للمسؤول.",
                details: "نظام ويب عملي لإدارة الكتب والأقسام مبني بإطار Laravel وفق بنية MVC. يوفّر عمليات إضافة وحذف وتعديل الكتب (CRUD) مع لوحة تحكم بسيطة ومنظمة للمسؤول.",
                tags: ["Laravel", "MVC", "CRUD", "MySQL"],
                icon: "fa-book-open"
            },
            {
                id: 3,
                title: "متجر تاو تاو الإلكتروني",
                label: "WordPress & WooCommerce",
                category: ["wordpress"],
                summary: "مبني بـ Elementor مع تحسين سرعة الموقع وضغط الصور باستخدام WebP Express و LiteSpeed Cache.",
                details: "متجر إلكتروني متجاوب مبني باستخدام WordPress و WooCommerce وأداة Elementor. تم التركيز بشكل أساسي على تحسين سرعة تحميل الصفحات وجودة الأداء عبر ضغط الصور باستخدام WebP Express وضبط التخزين المؤقت عبر LiteSpeed Cache.",
                tags: ["WordPress", "WooCommerce", "Elementor", "WebP Express", "LiteSpeed Cache"],
                icon: "fa-store"
            },
            {
                id: 4,
                title: "نظام متجر إلكتروني ومصادقة",
                label: "Native PHP & MySQL",
                category: ["php"],
                summary: "نظام إدارة ومصادقة مستخدمين محلي مبني بـ PHP النقية.",
                details: "مشروع ويب مبني بلغة PHP النقية (Native PHP) وقاعدة بيانات MySQL. يتضمن نظام مصادقة وتسجيل دخول للمستخدمين، وإدارة بيانات المتجر عبر لوحة تحكم محلية.",
                tags: ["Native PHP", "MySQL", "Authentication", "Local Dashboard"],
                icon: "fa-shield-halved"
            }
        ];

        const projectsGrid = document.getElementById('projects-grid');
        const filterButtons = document.querySelectorAll('.filter-btn');
        const modal = document.getElementById('project-modal');
        const modalContent = document.getElementById('modal-content');
        const closeModalBtn = document.getElementById('close-modal-btn');

  

        // فتح نافذة تفاصيل المشروع
        function openModal(project) {
            const tagsHtml = project.tags.map(tag => `
                <span class="px-3 py-1 rounded-lg bg-[#070B14] border border-[#1E293B] text-[#38BDF8] text-xs font-mono">
                    ${tag}
                </span>
            `).join('');

            modalContent.innerHTML = `
                <div class="flex items-center gap-3 mb-4 pl-10">
                    <div class="w-10 h-10 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/30 flex items-center justify-center text-[#3B82F6]">
                        <i class="fa-solid ${project.icon}"></i>
                    </div>
                    <span class="font-mono text-xs text-[#38BDF8]" dir="ltr">${project.label}</span>
                </div>
                <h3 class="text-2xl font-extrabold text-white mb-4">${project.title}</h3>
                <p class="text-slate-300 text-sm sm:text-base leading-8 mb-6">${project.details}</p>
                <div class="flex flex-wrap gap-2 pt-4 border-t border-[#1E293B]">
                    ${tagsHtml}
                </div>
            `;

            modal.classList.remove('hidden');
            modal.classList.add('flex');
        }

        function closeModal() {
            modal.classList.add('hidden');
            modal.classList.remove('flex');
        }

        closeModalBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') closeModal();
        });

        // تفعيل أزرار تصفية المشاريع
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => {
                    b.classList.remove('bg-[#3B82F6]', 'text-white');
                    b.classList.add('bg-[#0F172A]', 'text-slate-300', 'border', 'border-[#1E293B]');
                });
                btn.classList.remove('bg-[#0F172A]', 'text-slate-300', 'border', 'border-[#1E293B]');
                btn.classList.add('bg-[#3B82F6]', 'text-white');
                renderProjects(btn.getAttribute('data-filter'));
            });
        });


        // إشعار Toast
        let toastTimer;
        function showToast(message, isError = false) {
            const toast = document.getElementById('toast');
            const toastText = document.getElementById('toast-text');
            const toastIcon = document.getElementById('toast-icon');

            toastText.textContent = message;
            if (isError) {
                toastIcon.className = 'fa-solid fa-circle-exclamation text-rose-400';
                toast.classList.remove('border-[#38BDF8]/50');
                toast.classList.add('border-rose-500/50');
            } else {
                toastIcon.className = 'fa-solid fa-circle-check text-[#38BDF8]';
                toast.classList.remove('border-rose-500/50');
                toast.classList.add('border-[#38BDF8]/50');
            }

            toast.classList.remove('hidden');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
                toast.classList.add('hidden');
            }, 3500);
        }

        // نسخ النص للحافظة
        function copyToClipboard(text, successMsg) {
            const el = document.createElement('textarea');
            el.value = text;
            document.body.appendChild(el);
            el.select();
            document.execCommand('copy');
            document.body.removeChild(el);
            showToast(successMsg);
        }

        // إرسال نموذج التواصل
        document.getElementById('contact-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (!name || !email || !message) {
                showToast('يرجى تعبئة جميع الحقول المطلوبة', true);
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showToast('يرجى إدخال بريد إلكتروني صحيح', true);
                return;
            }

            showToast('تم إرسال رسالتك بنجاح، شكراً لتواصلك!');
            e.target.reset();
        });

        // قائمة الموبايل
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        const menuIcon = document.getElementById('menu-icon');

        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
            menuIcon.classList.toggle('fa-bars');
            menuIcon.classList.toggle('fa-xmark');
        });

        document.querySelectorAll('.mobile-link').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.add('hidden');
                menuIcon.classList.add('fa-bars');
                menuIcon.classList.remove('fa-xmark');
            });
        });

        // تحديث السنة في التذييل
        document.getElementById('year').textContent = new Date().getFullYear();


 
  (function () {
    const introText = 'أهلاً، أنا ';
    const nameText = 'محمود شحات';
const subtitleText = 'مطور واجهات خلفية أعمل بـ Laravel & PHP مع الاهتمام ببناء تطبيقات ويب منظمة وسريعة.\nأهتم بتفاصيل الكود وتطوير مواقع عملية تخدم المستخدم بشكل واضح وبسيط.';                        

    const introEl = document.getElementById('typewriter-intro');
    const nameEl = document.getElementById('typewriter-name');
    const subtitleEl = document.getElementById('typewriter-subtitle');
    const mainCursor = document.getElementById('typewriter-cursor');
    const subCursor = document.getElementById('subtitle-cursor');

    if (!introEl || !nameEl || !subtitleEl) return;

    const titleSpeed = 90;       // سرعة كتابة الاسم
    const subtitleSpeed = 60;    // سرعة كتابة الرسالة (أسرع شوية عشان أطول)
    const pauseBetween = 350;    // وقفة خفيفة بين الاسم والرسالة
    const pauseAfterAll = 2800;  // وقفة بعد ما الاتنين يخلصوا قبل ما يتشالوا
    const pauseBeforeRestart = 350;

    let i = 0, j = 0, k = 0;

    function resetAndRestart() {
      introEl.textContent = '';
      nameEl.textContent = '';
      subtitleEl.textContent = '';
      i = 0; j = 0; k = 0;

      if (subCursor) subCursor.style.display = 'none';
      if (mainCursor) mainCursor.style.display = 'inline-block';

      setTimeout(typeIntro, pauseBeforeRestart);
    }

    function typeIntro() {
      if (i < introText.length) {
        introEl.textContent += introText.charAt(i);
        i++;
        setTimeout(typeIntro, titleSpeed);
      } else {
        typeName();
      }
    }

    function typeName() {
      if (j < nameText.length) {
        nameEl.textContent += nameText.charAt(j);
        j++;
        setTimeout(typeName, titleSpeed);
      } else {
        if (mainCursor) mainCursor.style.display = 'none';
        if (subCursor) subCursor.style.display = 'inline-block';
        setTimeout(typeSubtitle, pauseBetween);
      }
    }

    function typeSubtitle() {
      if (k < subtitleText.length) {
        subtitleEl.textContent += subtitleText.charAt(k);
        k++;
        setTimeout(typeSubtitle, subtitleSpeed);
      } else {
        setTimeout(resetAndRestart, pauseAfterAll);
      }
    }

    typeIntro();
  })();










        