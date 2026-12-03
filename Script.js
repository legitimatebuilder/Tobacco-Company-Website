let introContainer = document.querySelector('.intro-container');
let introImageContainer = document.querySelector('.intro-image-container');


gsap.from('.intro-container', { duration: 1.5, x: '-120%', ease: 'elastic' });
gsap.from('.intro-image-container', { duration: 1.5, x: '120%', ease: 'elastic' });



// Scroll Reveal //
const scrollRevealOption = {
    reset: true,
    distance: '80px',
    duration: 2000,
};

ScrollReveal().reveal('.box-one', { ...scrollRevealOption, origin: 'bottom', delay: 500 });
ScrollReveal().reveal('.box-two', { ...scrollRevealOption, origin: 'bottom', delay: 1000 });
ScrollReveal().reveal('.box-three', { ...scrollRevealOption, origin: 'right', delay: 1500 });



const scrollRevealProductsInfo = {
    reset: true,
    distance: '100px',
    duration: 2000,
};

ScrollReveal().reveal('.products-info', { ...scrollRevealProductsInfo, origin: 'right' });