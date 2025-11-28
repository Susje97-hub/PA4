$(document).ready(function(){

    let slides = $('.slide');
    let index = 0;

    function nextSlide(){
        slides.removeClass('active');
        index = (index + 1) % slides.length;
        slides.eq(index).addClass('active');
    }

    // Cambia cada 3 segundos
    setInterval(nextSlide, 3000);
});
