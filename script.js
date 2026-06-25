/* =========================
   AL SALAM LAB - COMPLETE JS
========================= */

document.addEventListener('DOMContentLoaded', () => {

    /* ---- Navbar scroll ---- */
    const navbar = document.getElementById('navbar');

    const handleNavbarScroll = () => {
        navbar?.classList.toggle('scrolled', window.scrollY > 50);
    };

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();

    /* ---- Loader ---- */
    const loader = document.getElementById('loader');

    window.addEventListener('load', () => {
        setTimeout(() => loader?.classList.add('hidden'), 1200);
    });

    /* ---- Hamburger menu ---- */
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger?.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu?.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link, .dropdown-menu a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
        });
    });

    document.querySelector('.dropdown > .nav-link')?.addEventListener('click', e => {
        if (window.innerWidth <= 1100) {
            e.preventDefault();
            e.currentTarget.parentElement.classList.toggle('open');
        }
    });

    /* ---- Search ---- */
    const searchBtn = document.getElementById('searchBtn');
    const searchPopup = document.getElementById('searchPopup');
    const closeSearch = document.getElementById('closeSearch');
    const searchInput = document.getElementById('searchInput');
    const searchResults = document.getElementById('searchResults');

    const searchableSections = [
        { title: 'الرئيسية', titleEn: 'Home', href: '#home' },
        { title: 'حجز موعد', titleEn: 'Book Appointment', href: '#booking' },
        { title: 'عن معمل السلام', titleEn: 'About Al Salam', href: '#about' },
        { title: 'الخدمات', titleEn: 'Services', href: '#services' },
        { title: 'التحاليل والعروض', titleEn: 'Tests & Offers', href: '#tests' },
        { title: 'الزيارات المنزلية', titleEn: 'Home Visits', href: '#home-visit' },
        { title: 'التحضيرات', titleEn: 'Preparations', href: '#preparation' },
        { title: 'نتائج أونلاين', titleEn: 'Online Results', href: '#results' },
        { title: 'استشارات طبية', titleEn: 'Medical Consultations', href: '#contact' },
        { title: 'الأسئلة الشائعة', titleEn: 'FAQ', href: '#faq' },
        { title: 'تواصل معنا', titleEn: 'Contact', href: '#contact' }
    ];

    searchBtn?.addEventListener('click', () => {
        searchPopup?.classList.add('active');
        searchInput?.focus();
    });

    closeSearch?.addEventListener('click', () => searchPopup?.classList.remove('active'));

    searchPopup?.addEventListener('click', e => {
        if (e.target === searchPopup) searchPopup.classList.remove('active');
    });

    searchInput?.addEventListener('input', () => {
        const query = searchInput.value.trim().toLowerCase();
        const isEn = document.documentElement.lang === 'en';

        if (!query) {
            searchResults.innerHTML = '';
            return;
        }

        const matches = searchableSections.filter(s => {
            const text = isEn ? s.titleEn : s.title;
            return text.toLowerCase().includes(query);
        });

        if (matches.length === 0) {
            searchResults.innerHTML = `<div class="no-results">${isEn ? 'No results found' : 'لا توجد نتائج'}</div>`;
            return;
        }

        searchResults.innerHTML = matches.map(s =>
            `<a href="${s.href}">${isEn ? s.titleEn : s.title}</a>`
        ).join('');

        searchResults.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => searchPopup?.classList.remove('active'));
        });
    });

    /* ---- Reveal animation ---- */
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        reveals.forEach(el => {
            if (el.getBoundingClientRect().top < window.innerHeight - 80) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    /* ---- Accordion ---- */
    document.querySelectorAll('.accordion-header').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.parentElement;
            const parent = item.closest('.accordion');

            parent?.querySelectorAll('.accordion-item').forEach(acc => {
                if (acc !== item) acc.classList.remove('active');
            });

            item.classList.toggle('active');
        });
    });

    /* ---- Animated counters ---- */
    const counters = document.querySelectorAll('.counter');

    const runCounter = el => {
        const target = +el.dataset.target;
        const suffix = target === 98 ? '%' : '+';
        let current = 0;
        const step = target / 60;

        const update = () => {
            current += step;
            if (current < target) {
                el.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                el.textContent = target + suffix;
            }
        };

        update();
    };

    const counterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                runCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => counterObserver.observe(c));

    /* ---- Booking form ---- */
    const bookingForm = document.getElementById('bookingForm');
    const bookingCart = document.getElementById('bookingCart');
    const bookingCartBody = document.getElementById('bookingCartBody');
    const bookingRef = document.getElementById('bookingRef');
    const testTypeSelect = document.getElementById('testTypeSelect');
    const bookingTotalEl = document.getElementById('bookingTotal');
    const totalPriceInput = document.getElementById('totalPriceInput');

    const HOME_VISIT_FEE = 150;

    const bookingLabels = {
        ar: {
            name: 'الاسم',
            phone: 'رقم الهاتف',
            email: 'البريد الإلكتروني',
            testType: 'نوع التحليل',
            date: 'التاريخ',
            time: 'الوقت',
            homeVisit: 'زيارة منزلية',
            homeVisitYes: 'نعم',
            homeVisitNo: 'لا',
            total: 'الإجمالي',
            currency: 'ج.م',
            refPrefix: 'رقم الحجز:'
        },
        en: {
            name: 'Name',
            phone: 'Phone',
            email: 'Email',
            testType: 'Test Type',
            date: 'Date',
            time: 'Time',
            homeVisit: 'Home Visit',
            homeVisitYes: 'Yes',
            homeVisitNo: 'No',
            total: 'Total',
            currency: 'EGP',
            refPrefix: 'Booking Ref:'
        }
    };

    const getSelectedTestPrice = () => {
        const option = testTypeSelect?.options[testTypeSelect.selectedIndex];
        return option ? parseInt(option.dataset.price, 10) || 0 : 0;
    };

    const isHomeVisitSelected = () =>
        bookingForm?.querySelector('[name="homeVisit"]:checked')?.value === 'yes';

    const updateBookingTotal = () => {
        const basePrice = getSelectedTestPrice();
        const homeFee = isHomeVisitSelected() ? HOME_VISIT_FEE : 0;
        const total = basePrice + homeFee;

        if (bookingTotalEl) bookingTotalEl.textContent = total;
        if (totalPriceInput) totalPriceInput.value = total;

        return total;
    };

    testTypeSelect?.addEventListener('change', updateBookingTotal);

    bookingForm?.querySelectorAll('[name="homeVisit"]').forEach(radio => {
        radio.addEventListener('change', updateBookingTotal);
    });

    const resetBookingView = () => {
        if (bookingCart) bookingCart.hidden = true;
        if (bookingForm) bookingForm.hidden = false;
    };

    const prefillBooking = testValue => {
        resetBookingView();

        if (testTypeSelect) {
            testTypeSelect.value = testValue;
            testTypeSelect.dispatchEvent(new Event('change'));
        }

        updateBookingTotal();

        bookingForm?.classList.add('highlight-flash');
        setTimeout(() => bookingForm?.classList.remove('highlight-flash'), 1200);

        document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    document.querySelectorAll('.book-item-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            e.preventDefault();
            const testValue = btn.dataset.test;
            if (testValue) prefillBooking(testValue);
        });
    });

    bookingForm?.addEventListener('submit', e => {
        e.preventDefault();

        const isEn = document.documentElement.lang === 'en';
        const labels = isEn ? bookingLabels.en : bookingLabels.ar;
        const formData = new FormData(bookingForm);
        const testLabel = testTypeSelect.options[testTypeSelect.selectedIndex].textContent.trim();
        const homeVisit = formData.get('homeVisit');
        const homeVisitText = homeVisit === 'yes' ? labels.homeVisitYes : labels.homeVisitNo;
        const total = updateBookingTotal();

        const fields = [
            { key: 'name', value: formData.get('name') },
            { key: 'phone', value: formData.get('phone') },
            { key: 'email', value: formData.get('email') },
            { key: 'testType', value: testLabel },
            { key: 'date', value: formData.get('date') },
            { key: 'time', value: formData.get('time') },
            { key: 'homeVisit', value: homeVisitText },
            { key: 'total', value: `${total} ${labels.currency}` }
        ];

        const refNumber = 'BK-' + Date.now().toString().slice(-8);
        bookingRef.textContent = `${labels.refPrefix} ${refNumber}`;

        bookingCartBody.innerHTML = fields.map(f => `
            <div class="booking-cart-row">
                <span class="booking-cart-label">${labels[f.key]}</span>
                <span class="booking-cart-value">${f.value}</span>
            </div>
        `).join('');

        bookingForm.hidden = true;
        bookingCart.hidden = false;
        bookingCart.classList.add('active');
        bookingCart.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    updateBookingTotal();

    /* ---- Contact form ---- */
    const contactForm = document.getElementById('contactForm');
    const contactSuccess = document.getElementById('contactSuccess');

    contactForm?.addEventListener('submit', e => {
        e.preventDefault();
        contactSuccess?.classList.add('show');
        contactForm.reset();
        setTimeout(() => contactSuccess?.classList.remove('show'), 5000);
    });

    /* ---- Newsletter ---- */
    document.getElementById('newsletterForm')?.addEventListener('submit', e => {
        e.preventDefault();
        const isEn = document.documentElement.lang === 'en';
        alert(isEn ? 'Subscribed successfully!' : 'تم الاشتراك بنجاح!');
        e.target.reset();
    });

    /* ---- Results portal ---- */
    const resultsForm = document.getElementById('resultsForm');
    const medicalReport = document.getElementById('medicalReport');

    resultsForm?.addEventListener('submit', e => {
        e.preventDefault();
        const patientId = document.getElementById('patientId')?.value.trim();
        const nationalId = document.getElementById('nationalId')?.value.trim();
        const isEn = document.documentElement.lang === 'en';

        if (patientId === 'PT-12345' && nationalId.length >= 10) {
            medicalReport.style.display = 'block';
            medicalReport.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        } else {
            alert(isEn
                ? 'Demo: Use Patient ID "PT-12345" and a valid National ID'
                : 'تجريبي: استخدم رقم المريض "PT-12345" ورقم قومي صحيح');
        }
    });

    /* ---- BMI calculator ---- */
    const calcBMI = document.getElementById('calcBMI');
    const bmiValue = document.getElementById('bmiValue');
    const bmiStatus = document.getElementById('bmiStatus');

    calcBMI?.addEventListener('click', () => {
        const weight = parseFloat(document.getElementById('weight')?.value);
        const height = parseFloat(document.getElementById('height')?.value);
        const isEn = document.documentElement.lang === 'en';

        if (!weight || !height) {
            alert(isEn ? 'Please enter weight and height' : 'يرجى إدخال الوزن والطول');
            return;
        }

        const bmi = weight / ((height / 100) ** 2);
        let statusAr, statusEn;

        if (bmi < 18.5) {
            statusAr = 'نحافة';
            statusEn = 'Underweight';
        } else if (bmi < 25) {
            statusAr = 'وزن طبيعي';
            statusEn = 'Normal Weight';
        } else if (bmi < 30) {
            statusAr = 'زيادة وزن';
            statusEn = 'Overweight';
        } else {
            statusAr = 'سمنة';
            statusEn = 'Obese';
        }

        bmiValue.textContent = bmi.toFixed(1);
        bmiStatus.textContent = isEn ? statusEn : statusAr;
        bmiStatus.dataset.ar = statusAr;
        bmiStatus.dataset.en = statusEn;
    });

    /* ---- Testimonials slider ---- */
    const track = document.getElementById('testimonialsTrack');
    const slides = track?.querySelectorAll('.testimonial-card') || [];
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const sliderDots = document.getElementById('sliderDots');
    let currentSlide = 0;
    let slideInterval;

    const isRTL = () => document.documentElement.dir === 'rtl';

    const showSlide = index => {
        if (!track || !slides.length) return;

        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        const offset = isRTL() ? currentSlide * 100 : -currentSlide * 100;
        track.style.transform = `translateX(${offset}%)`;

        sliderDots?.querySelectorAll('span').forEach((dot, i) => {
            dot.classList.toggle('active', i === currentSlide);
        });
    };

    slides.forEach((_, i) => {
        const dot = document.createElement('span');
        dot.addEventListener('click', () => {
            showSlide(i);
            resetSlideInterval();
        });
        sliderDots?.appendChild(dot);
    });

    prevBtn?.addEventListener('click', () => {
        showSlide(currentSlide - 1);
        resetSlideInterval();
    });

    nextBtn?.addEventListener('click', () => {
        showSlide(currentSlide + 1);
        resetSlideInterval();
    });

    const resetSlideInterval = () => {
        clearInterval(slideInterval);
        slideInterval = setInterval(() => showSlide(currentSlide + 1), 5000);
    };

    if (slides.length) {
        showSlide(0);
        resetSlideInterval();
    }

    /* ---- Login modal ---- */
    const loginBtn = document.getElementById('loginBtn');
    const loginModal = document.getElementById('loginModal');
    const modalClose = document.getElementById('modalClose');

    loginBtn?.addEventListener('click', e => {
        e.preventDefault();
        loginModal?.classList.add('active');
    });

    modalClose?.addEventListener('click', () => loginModal?.classList.remove('active'));

    loginModal?.addEventListener('click', e => {
        if (e.target === loginModal) loginModal.classList.remove('active');
    });

    document.getElementById('loginForm')?.addEventListener('submit', e => {
        e.preventDefault();
        const isEn = document.documentElement.lang === 'en';
        alert(isEn ? 'Login feature coming soon!' : 'ميزة تسجيل الدخول قريباً!');
        loginModal?.classList.remove('active');
    });

    /* ---- Dark mode ---- */
    const darkModeToggle = document.getElementById('darkModeToggle');
    const darkIcon = darkModeToggle?.querySelector('i');

    if (localStorage.getItem('theme') === 'dark') {
        document.body.classList.add('dark-mode');
        if (darkIcon) darkIcon.className = 'fas fa-sun';
    }

    darkModeToggle?.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');

        if (darkIcon) darkIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    /* ---- Back to top ---- */
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        backToTop?.classList.toggle('show', window.scrollY > 400);
    });

    backToTop?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ---- Chat widget ---- */
    const chatToggle = document.getElementById('chatToggle');
    const chatWindow = document.getElementById('chatWindow');
    const chatClose = document.getElementById('chatClose');
    const chatBody = document.getElementById('chatBody');
    const chatInput = document.getElementById('chatInput');
    const chatSend = document.getElementById('chatSend');
    const chatBadge = document.querySelector('.chat-badge');

    chatToggle?.addEventListener('click', () => {
        chatWindow?.classList.toggle('active');
        chatBadge && (chatBadge.style.display = 'none');
    });

    chatClose?.addEventListener('click', () => chatWindow?.classList.remove('active'));

    const botReplies = {
        ar: {
            'أسعار': 'أسعار التحاليل تبدأ من 150 ج.م. تفضل بزيارة قسم التحاليل أو تواصل معنا.',
            'مواعيد': 'نعمل يومياً من 8 صباحاً حتى 11 مساءً. الزيارات المنزلية من 9 ص إلى 9 م.',
            'زيارة': 'يمكنك حجز زيارة منزلية من قسم الحجز أو الضغط على "اطلب زيارة منزلية".',
            default: 'شكراً لتواصلك! للمساعدة اتصل على 0100-1234567 أو زُر قسم تواصل معنا.'
        },
        en: {
            'price': 'Test prices start from 150 EGP. Visit our Tests section or contact us.',
            'hour': 'We work daily from 8 AM to 11 PM. Home visits from 9 AM to 9 PM.',
            'visit': 'You can book a home visit from the Booking section.',
            default: 'Thank you! For help call 0100-1234567 or visit our Contact section.'
        }
    };

    const addChatMessage = (text, isUser = false) => {
        const msg = document.createElement('div');
        msg.className = `chat-message ${isUser ? 'user' : 'bot'}`;

        if (!isUser) {
            msg.innerHTML = `
                <div class="chat-message-avatar"><i class="fas fa-robot"></i></div>
                <div class="chat-message-content"><p>${text}</p></div>`;
        } else {
            msg.innerHTML = `<div class="chat-message-content"><p>${text}</p></div>`;
        }

        chatBody?.appendChild(msg);
        chatBody.scrollTop = chatBody.scrollHeight;
    };

    const getBotReply = text => {
        const isEn = document.documentElement.lang === 'en';
        const replies = isEn ? botReplies.en : botReplies.ar;
        const lower = text.toLowerCase();

        if (isEn) {
            if (lower.includes('price') || lower.includes('cost')) return replies['price'];
            if (lower.includes('hour') || lower.includes('time') || lower.includes('work')) return replies['hour'];
            if (lower.includes('visit') || lower.includes('home')) return replies['visit'];
        } else {
            if (text.includes('أسعار') || text.includes('سعر')) return replies['أسعار'];
            if (text.includes('مواعيد') || text.includes('موعد')) return replies['مواعيد'];
            if (text.includes('زيارة') || text.includes('منزل')) return replies['زيارة'];
        }

        return replies.default;
    };

    const sendChatMessage = () => {
        const text = chatInput?.value.trim();
        if (!text) return;

        addChatMessage(text, true);
        chatInput.value = '';

        setTimeout(() => addChatMessage(getBotReply(text)), 800);
    };

    chatSend?.addEventListener('click', sendChatMessage);

    chatInput?.addEventListener('keypress', e => {
        if (e.key === 'Enter') sendChatMessage();
    });

    document.querySelectorAll('.quick-reply').forEach(btn => {
        btn.addEventListener('click', () => {
            const text = btn.textContent.trim();
            addChatMessage(text, true);
            setTimeout(() => addChatMessage(getBotReply(text)), 800);
            document.getElementById('chatQuickReplies')?.remove();
        });
    });

    /* ---- Language switch ---- */
    const langToggle = document.getElementById('langToggle');
    const langText = document.getElementById('langText');

    const switchLanguage = () => {
        const isArabic = document.documentElement.lang === 'ar';

        document.documentElement.lang = isArabic ? 'en' : 'ar';
        document.documentElement.dir = isArabic ? 'ltr' : 'rtl';
        if (langText) langText.textContent = isArabic ? 'AR' : 'EN';

        document.querySelectorAll('[data-ar][data-en]').forEach(el => {
            const key = isArabic ? 'en' : 'ar';
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                const placeholder = el.dataset[`${key}Placeholder`];
                if (placeholder) el.placeholder = placeholder;
            } else if (el.tagName === 'OPTION') {
                el.textContent = el.dataset[key];
            } else {
                el.textContent = el.dataset[key];
            }
        });

        document.querySelectorAll('[data-ar-placeholder][data-en-placeholder]').forEach(el => {
            const key = isArabic ? 'enPlaceholder' : 'arPlaceholder';
            el.placeholder = el.dataset[key];
        });

        showSlide(currentSlide);
    };

    langToggle?.addEventListener('click', switchLanguage);

    /* ---- Smooth scroll for anchor links ---- */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            const href = anchor.getAttribute('href');
            if (href === '#') return;

            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    /* ---- Set min date for booking ---- */
    const dateInput = bookingForm?.querySelector('input[name="date"]');
    if (dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
    }
});
