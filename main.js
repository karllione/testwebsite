// 1. Инициализация гамбургер-меню
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const menuBtnIcon = menuBtn.querySelector("i");

if(menuBtn && navLinks) {
    menuBtn.addEventListener("click", () =>  {
        const isOpen = navLinks.classList.toggle("open");
        menuBtnIcon.className = isOpen ? "ri-close-line" : "ri-menu-line";
    });

    navLinks.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuBtnIcon.className = "ri-menu-line";
    });
}

// 2. Фиксированная шапка (навигация)
window.addEventListener('scroll', () => {
    document.querySelector('nav').classList.toggle('scrolled', window.scrollY > 10);
    }, {passive: true });


// 3. Анимации появления элементов
const sr = ScrollReveal({
    distance: '50px',
    duration: 800,
    viewFactor: 0.05,
    mobile: true,
    reset: false
});

sr.reveal('.header__content h1', { delay: 600 });
sr.reveal('.header__content h2', { origin: 'left', delay: 700 });
sr.reveal('.header__content h3', { origin: 'right', delay: 600 });
sr.reveal('.header__content p', { delay: 900 });
sr.reveal('.header__content form', { delay: 1100, distance: '30px' });

sr.reveal(".about__img", { 
    origin: "left", 
    delay: 700
});

sr.reveal(".section__subtitle", { delay: 250 });
sr.reveal(".section__title", { delay: 300 });

sr.reveal(".about__info", { 
    origin: "right", 
    delay: 400 
});

sr.reveal(".about__data p", { delay: 300 });

sr.reveal(".services__heading", { origin: 'top', delay: 400 });
sr.reveal(".services__subtitle", { origin: 'right', delay: 500 });
sr.reveal(".services__footer-text", { delay: 500 });
sr.reveal(".services__btn", { delay: 900 });

// 4. Печать текста
if(document.querySelector(".multiple-text")) {
    new Typed(".multiple-text", {
        strings: ["сложными ситуациями", "экзотическими животными", "счастьем ваших питомцев"],
        typeSpeed: 90,
        backSpeed: 50, 
        loop: true
    });
}
