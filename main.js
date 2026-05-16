// main.js
gsap.registerPlugin(ScrollTrigger);
let mm = gsap.matchMedia();
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    orientation: 'vertical',
    gestureOrientation: 'vertical',
    smoothTouch: false,
    touchMultiplier: 2,
});
lenis.stop();

const loaderIconTl = gsap.timeline({ repeat: -1 });
loaderIconTl.to(".loader-icon", { rotation: 360, duration: 10, ease: "none" })
    .to(".loader-icon", { scale: 1.2, filter: "drop-shadow(0 0 20px #D4AF37)", duration: 1, yoyo: true, repeat: -1, ease: "power1.inOut" }, 0);

const facts = [
    "Did you know? The Great Pyramid was the tallest building in the world for 3,800 years.",
    "Did you know? Ancient Egyptians were the first to invent toothpaste.",
    "Did you know? The first peace treaty in history was signed during Ramesses II's reign.",
    "Did you know? Women in ancient Egypt had the legal right to own property and divorce.",
    "Did you know? The calendar we use today originated from the ancient Egyptian calendar."
];
const loaderText = document.querySelector('.loader-text');
let factInterval;

function rotateFacts() {
    if (!loaderText) return;
    factInterval = setInterval(() => {
        gsap.to(loaderText, {
            opacity: 0, y: -10, duration: 0.5, onComplete: () => {
                const randomFact = facts[Math.floor(Math.random() * facts.length)];
                loaderText.innerText = randomFact;
                gsap.to(loaderText, { opacity: 1, y: 0, duration: 0.5 });
            }
        });
    }, 3000);
}
rotateFacts();

const progressTween = gsap.to(".loader-progress-bar", { width: "80%", duration: 3, ease: "power1.inOut" });

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => { lenis.raf(time * 1000); });
gsap.ticker.lagSmoothing(0);

// Custom cursor
const cursor = document.querySelector('.custom-cursor');
const ring = document.querySelector('.cursor-ring');
if (cursor && ring) {
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, { x: e.clientX - 18, y: e.clientY - 4, duration: 0.15, ease: "power2.out" });
        gsap.to(ring, { x: e.clientX - 25, y: e.clientY - 25, duration: 0.35, ease: "power2.out" });
    });
    const interactiveEls = 'a, button, .civ-card, .king-card, .god-card, .achievement-row, .btn-primary, .lang-switch, .gallery-item, .nile-fact-card';
    document.querySelectorAll(interactiveEls).forEach(el => {
        el.addEventListener('mouseenter', () => { cursor.classList.add('active'); ring.classList.add('active'); });
        el.addEventListener('mouseleave', () => { cursor.classList.remove('active'); ring.classList.remove('active'); });
    });
}

// Navbar scroll effect
const nav = document.querySelector('.navbar');
ScrollTrigger.create({
    start: 'top -80',
    onUpdate: (self) => {
        if (self.direction === 1) nav.classList.add('scrolled');
        else if (self.scroll() < 80) nav.classList.remove('scrolled');
    }
});

// Hero animation
const heroTl = gsap.timeline({ paused: true });
heroTl.from(".hero-bg img", { scale: 1.5, duration: 2.5, ease: "power3.out" })
    .from(".reveal-text", { y: 100, opacity: 0, duration: 1.2, stagger: 0.2, ease: "power4.out" }, "-=1.5")
    .from(".reveal-text-sub", { opacity: 0, duration: 1, ease: "power2.out" }, "-=0.5")
    .from(".scroll-indicator", { opacity: 0, y: -20, duration: 1 }, "-=0.5");

// Timeline horizontal scroll
const timelineContainer = document.querySelector(".timeline-container");
let timelineST = null;

function buildTimeline() {
    if (!timelineContainer) return;
    if (timelineST) timelineST.kill();
    gsap.set(timelineContainer, { clearProps: "all" });

    const isMobile = window.innerWidth < 768;

    // On mobile: disable pin + horizontal mapping.
    // Keep horizontal scrolling using native overflow-x (touch/drag + scrollbar).
    if (isMobile) {
        timelineST = null;
        gsap.set(timelineContainer, { clearProps: "x" });
        return;
    }

    const isRTL = document.documentElement.dir === 'rtl';
    const scrollWidth = timelineContainer.scrollWidth;
    const tween = gsap.to(timelineContainer, {
        x: () => (isRTL ? 1 : -1) * (scrollWidth - window.innerWidth),
        ease: "none"
    });
    timelineST = ScrollTrigger.create({
        trigger: ".history-timeline",
        start: "top top",
        end: () => "+=" + scrollWidth,
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        animation: tween
    });
}
window.rebuildTimeline = buildTimeline;
window.addEventListener('resize', () => { buildTimeline(); });

// Global animations
function initGlobalAnimations() {
    ScrollTrigger.getAll().forEach(st => {
        if (st.trigger && !st.trigger.classList.contains('history-timeline') && !st.vars.pin) st.kill();
    });

    document.querySelectorAll('.section-title').forEach(title => {
        gsap.set(title.children, { clearProps: "all" });
        gsap.fromTo(title.children,
            { y: 30, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: title, start: "top 92%", toggleActions: "play none none none" } }
        );
    });

    document.querySelectorAll('.civ-grid').forEach(grid => {
        const cards = grid.querySelectorAll('.civ-card');
        gsap.set(cards, { clearProps: "all" });
        gsap.fromTo(cards,
            { y: 40, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: grid, start: "top 88%", toggleActions: "play none none none" } }
        );
    });

    const kingsGrid = document.querySelector('.kings-grid');
    if (kingsGrid) {
        gsap.set('.king-card', { clearProps: "all" });
        gsap.fromTo('.king-card',
            { y: 40, autoAlpha: 0, scale: 0.98 },
            { y: 0, autoAlpha: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: kingsGrid, start: "top 88%", toggleActions: "play none none none" } }
        );
    }

    const godsGrid = document.querySelector('.gods-grid');
    if (godsGrid) {
        gsap.set('.god-card', { clearProps: "all" });
        gsap.fromTo('.god-card',
            { y: 30, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.05, ease: "power2.out", scrollTrigger: { trigger: godsGrid, start: "top 88%", toggleActions: "play none none none" } }
        );
    }

    document.querySelectorAll('.achievement-row').forEach(row => {
        gsap.set(row, { clearProps: "all" });
        gsap.fromTo(row,
            { y: 30, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.8, ease: "power2.out", scrollTrigger: { trigger: row, start: "top 90%", toggleActions: "play none none none" } }
        );
    });

    const nileFacts = document.querySelector('.nile-facts');
    if (nileFacts) {
        gsap.set('.nile-fact-card', { clearProps: "all" });
        gsap.fromTo('.nile-fact-card',
            { y: 20, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.6, stagger: 0.1, ease: "power2.out", scrollTrigger: { trigger: nileFacts, start: "top 90%", toggleActions: "play none none none" } }
        );
    }

    gsap.set(".gem-content > *, .gem-visual", { clearProps: "all" });
    const gemTl = gsap.timeline({
        scrollTrigger: { trigger: ".gem", start: "top 85%", toggleActions: "play none none none" }
    });
    gemTl.from(".gem-content > *", { x: 50, autoAlpha: 0, duration: 0.8, stagger: 0.1, ease: "power2.out" })
        .from(".gem-visual", { scale: 0.9, autoAlpha: 0, duration: 1, ease: "power2.out" }, "-=0.5");

    gsap.set(".gallery-item, .gallery-content > *", { clearProps: "all" });
    gsap.from(".gallery-item", { x: -50, autoAlpha: 0, duration: 1, ease: "power2.out", scrollTrigger: { trigger: ".heritage-gallery", start: "top 90%" } });
    gsap.from(".gallery-content > *", { x: 50, autoAlpha: 0, duration: 1, stagger: 0.2, ease: "power2.out", scrollTrigger: { trigger: ".heritage-gallery", start: "top 90%" } });

    document.querySelectorAll('.stat .num').forEach(num => {
        gsap.set(num, { clearProps: "all" });
        const text = num.innerText;
        const value = parseInt(text.replace(/,/g, ''));
        const suffix = text.replace(/[0-9,]/g, '');
        if (!isNaN(value)) {
            const obj = { val: 0 };
            gsap.to(obj, {
                val: value, duration: 2, ease: "power2.out",
                scrollTrigger: { trigger: num, start: "top 95%", toggleActions: "play none none none" },
                onUpdate: () => { num.innerText = Math.floor(obj.val).toLocaleString() + suffix; }
            });
        }
    });

    gsap.utils.toArray('.img-wrapper img, .gallery-item img, #hero-img').forEach(img => {
        const isHero = img.id === 'hero-img';
        gsap.set(img, { scale: isHero ? 1.2 : 1.15 });
        gsap.fromTo(img,
            { yPercent: isHero ? 0 : -15 },
            { yPercent: isHero ? 20 : 15, ease: "none", scrollTrigger: { trigger: isHero ? ".hero" : img.parentElement, start: isHero ? "top top" : "top bottom", end: "bottom top", scrub: true } }
        );
    });

    ScrollTrigger.refresh();
}
window.initGlobalAnimations = initGlobalAnimations;

// Image hover effect
document.querySelectorAll('.img-wrapper').forEach(wrapper => {
    const img = wrapper.querySelector('img');
    if (!img) return;
    wrapper.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = wrapper.getBoundingClientRect();
        const x = (e.clientX - left) / width - 0.5;
        const y = (e.clientY - top) / height - 0.5;
        gsap.to(img, { x: x * 15, y: y * 15, duration: 0.5, ease: "power2.out" });
    });
    wrapper.addEventListener('mouseleave', () => {
        gsap.to(img, { x: 0, y: 0, scale: img.id === 'hero-img' ? 1.2 : 1.15, duration: 0.5, ease: "power2.out" });
    });
});

// Load event
window.addEventListener('load', () => {
    setTimeout(() => {
        buildTimeline();
        initGlobalAnimations();
        ScrollTrigger.refresh();
    }, 200);

    const loader = document.querySelector('.loader-wrapper');
    if (loader) {
        progressTween.kill();
        gsap.to(".loader-progress-bar", {
            width: "100%", duration: 0.5, ease: "power2.out",
            onComplete: () => {
                if (factInterval) clearInterval(factInterval);
                gsap.to(loader, {
                    opacity: 0, duration: 0.8,
                    onComplete: () => {
                        loaderIconTl.kill();
                        loader.style.display = 'none';
                        lenis.start();
                        heroTl.play();
                        ScrollTrigger.refresh();
                    }
                });
            }
        });
    }
});

let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => { ScrollTrigger.refresh(); }, 250);
});

// Mobile menu
const menuBtn = document.querySelector('.menu-toggle');
const navLinks2 = document.querySelector('.nav-links');
if (menuBtn && navLinks2) {
    menuBtn.addEventListener('click', () => {
        menuBtn.classList.toggle('active');
        navLinks2.classList.toggle('active');
        if (navLinks2.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    });
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            navLinks2.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// البارتيكالز
function createParticles() {
    const container = document.getElementById('particlesBg');
    if (!container) return;
    const particleCount = window.innerWidth < 768 ? 40 : 80;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        particle.style.width = (Math.random() * 6 + 2) + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particle.style.animation = `floatParticle ${Math.random() * 20 + 15}s linear ${Math.random() * -30}s infinite`;
        container.appendChild(particle);
    }
}

const style = document.createElement('style');
style.textContent = `@keyframes floatParticle {
    0% { transform: translateY(0vh) translateX(0) rotate(0deg); opacity: 0; }
    10% { opacity: 0.6; }
    90% { opacity: 0.4; }
    100% { transform: translateY(-100vh) translateX(80px) rotate(360deg); opacity: 0; }
}`;
document.head.appendChild(style);

createParticles();

window.addEventListener('resize', () => {
    const container = document.getElementById('particlesBg');
    if (container) {
        // FIX 2: نوقف الـ animations القديمة قبل ما نمسح الـ particles عشان منعملش memory leak
        gsap.killTweensOf(container.querySelectorAll('.particle'));
        container.innerHTML = '';
        createParticles();
    }
});

//NAVBAR ACTIVE LINK HIGHLIGHT 
function setActive(id) {
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
        }
    });
}

function setActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = ['hero', 'civilization', 'history', 'kings', 'gods', 'temples', 'gem'];

    function updateActiveLink() {
        // FIX 3: بدل offsetTop بنستخدم getBoundingClientRect عشان يشتغل صح مع الـ pinned timeline
        const scrollY = window.scrollY + 100;

        for (const sectionId of sections) {
            const section = document.getElementById(sectionId);
            if (!section) continue;
            const top = section.getBoundingClientRect().top + window.scrollY;
            const bottom = top + section.offsetHeight;
            if (scrollY >= top && scrollY < bottom) {
                setActive(sectionId);
                break;
            }
        }
    }

    window.addEventListener('scroll', updateActiveLink);
    window.addEventListener('resize', updateActiveLink);
    updateActiveLink();

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

setActiveNavLink();
