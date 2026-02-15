var swiper = new Swiper(".mySwiper", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: "auto", // Оставляем auto, чтобы работало на всех экранах
    initialSlide: 0,
    coverflowEffect: {
        rotate: 0,
        stretch: -30,
        depth: 0,
        modifier: 1,
        slideShadows: false,
    },
    // Добавляем пагинацию
    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },
    // Добавляем стрелки
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
});