$(document).ready(function () {
  //мобильное меню
  $('#mobile-menu-btn').click( function(event){
      event.preventDefault();
      $('#mobile-menu').fadeIn();
      $('#mm__wrapper')
          .css('visibility', 'visible')
          .css('transform', 'translateX(0)');
      $("body").css("overflow","hidden");
  });
  //закрытие мобильного меню
  $('.mm__close').click( function(){
      $('#mobile-menu').fadeOut();
      $('#mm__wrapper')
          .css('visibility', 'hidden')
          .css('transform', 'translateX(-100%)');
      $("body").css("overflow","auto");
  });
});



const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;

prevButton.addEventListener('click', () => {
  slideIndex = (slideIndex - 1 + slideCount) % slideCount;
  slide();
});

nextButton.addEventListener('click', () => {
  slideIndex = (slideIndex + 1) % slideCount;
  slide();
});

const slide = () => {
  const imageWidth = slider.clientWidth;
  const slideOffset = -slideIndex * imageWidth;
  slider.style.transform = `translateX(${slideOffset}px)`;
}

window.addEventListener('load', () => {
  slide();
});








