new WOW({
    animateClass: 'animate__animated'
}).init();

const swiper = new Swiper('.swiper', {
    pagination: {
        el: '.project-pagination',
        clickable: true,
        bulletClass: 'project-bullet',
        bulletActiveClass: 'project-bullet-active',
    },
});