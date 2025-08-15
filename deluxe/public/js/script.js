document.addEventListener('DOMContentLoaded', function() {
    // Carrusel automático
    const slides = document.querySelectorAll('.carousel-slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    let interval = null;

    function showSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        indicators.forEach((ind, i) => {
            ind.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }

    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function startCarousel() {
        interval = setInterval(nextSlide, 4000);
    }

    function stopCarousel() {
        clearInterval(interval);
    }

    indicators.forEach((ind, i) => {
        ind.addEventListener('click', () => {
            showSlide(i);
            stopCarousel();
            startCarousel();
        });
    });

    showSlide(0);
    startCarousel();

    // Formulario de contacto
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        formMessage.textContent = '¡Gracias por contactarnos! Nos comunicaremos contigo pronto.';
        formMessage.style.color = '#1a1a2e';
        form.reset();
        setTimeout(() => {
            formMessage.textContent = '';
        }, 4000);
    });
}); 