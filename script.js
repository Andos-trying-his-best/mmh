const hamburger = document.getElementById('hamburger');
const hiddensec = document.getElementById('hiddenSecID');

function toggleMenu() {
    hiddensec.classList.toggle('active');

    if (hiddensec.classList.contains('active')) {
        // Menu opened — lock everything
        hamburger.style.color = 'black';
        hiddensec.style.backgroundColor = 'white';
        document.body.style.overflow = 'hidden';
        document.body.style.height = '100%';
        document.documentElement.style.overflow = 'hidden';
        document.documentElement.style.height = '100%';
        window.scrollTo(0, window.scrollY); // anchor scroll position
    } else {
        // Menu closed — restore everything
        hamburger.style.color = 'white';
        hiddensec.style.backgroundColor = 'white';
        document.body.style.overflow = '';
        document.body.style.height = '';
        document.documentElement.style.overflow = '';
        document.documentElement.style.height = '';
        setBodyHeight(); // restore smooth scroll height
    }
}

hamburger.addEventListener('click', toggleMenu);

const hiddenLinks = hiddensec.querySelectorAll('a');
hiddenLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (hiddensec.classList.contains('active')) toggleMenu();
    });
});

const Work    = document.querySelector('.WorkID');
const Comp    = document.querySelector('.CompID');
const Publicc = document.querySelector('.PublID');
const Projj = document.querySelector('.ProjID');
const Cont    = document.querySelector('.ContID');
const navbar  = document.getElementById("navlistID");
const Logo    = document.getElementById("LogoID");
const heroContent = document.querySelector('.herocontent');

window.addEventListener('load', () => {
    setTimeout(() => Work.classList.add('show'), 100);
    setTimeout(() => Comp.classList.add('show'), 300);
    setTimeout(() => Publicc.classList.add('show'), 500);
    setTimeout(() => Projj.classList.add('show'), 600);
    setTimeout(() => Cont.classList.add('show'), 700);

    setTimeout(() => {
        navbar.style.opacity = '1';
        navbar.style.transform = 'translateY(0px)';
        Logo.style.opacity = '1';
        Logo.style.transform = 'translateX(15px)';
    }, 200);

    setTimeout(() => heroContent.classList.add('show'), 1000);
});

// ===== Carousel =====

const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.carousel img');
let currentIndex = 0;
const slideHeight = 500;

function moveCarousel(direction) {
    if (direction === 'down') {
        currentIndex++;
        if (currentIndex >= slides.length) currentIndex = 0;
    } else {
        currentIndex--;
        if (currentIndex < 0) currentIndex = slides.length - 1;
    }
    track.style.transform = `translateY(-${currentIndex * slideHeight}px)`;
}

setInterval(() => moveCarousel('down'), 3500);

// ===== Intersection Observers =====

function makeObserver(selector, threshold) {
    const el = document.querySelector(selector);
    if (!el) return;
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                el.classList.add('show');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold });
    obs.observe(el);
}

const aboutSection = document.querySelector('.about');
const carousel     = document.querySelector('.carousel');

const aboutObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            carousel.classList.add('show');
            aboutSection.classList.add('show');
            aboutObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.35 });

aboutObserver.observe(aboutSection);

makeObserver('.material',  0.25);
makeObserver('.process',   0.12);
makeObserver('.projects',  0.12);
makeObserver('.contact',   0.15);
makeObserver('.faq',       0.12);
makeObserver('.footer',    0.08);

// ===== FAQ Accordion =====

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    item.querySelector('.faq-question').addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach(i => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
    });
});

// ===== Smooth Scroll =====

const smoothContent = document.getElementById('smooth-content');
let currentScroll = 0;
let targetScroll  = 0;
const ease = 0.075;

function lerp(a, b, t) { return a + (b - a) * t; }

function smoothLoop() {
    currentScroll = lerp(currentScroll, targetScroll, ease);
    if (Math.abs(targetScroll - currentScroll) < 0.05) currentScroll = targetScroll;
    smoothContent.style.transform = `translateY(-${currentScroll}px)`;
    requestAnimationFrame(smoothLoop);
}

function setBodyHeight() {
    document.body.style.height = `${smoothContent.getBoundingClientRect().height}px`;
}

window.addEventListener('scroll', () => { targetScroll = window.pageYOffset; });
window.addEventListener('resize', setBodyHeight);

smoothLoop();
setBodyHeight();

window.addEventListener('load', () => {
    setTimeout(setBodyHeight, 100);
    setTimeout(setBodyHeight, 500);
    setTimeout(setBodyHeight, 1000);
});