var heroSlideAtual = 0;
var heroTimer = null;
var heroTotalSlides = document.querySelectorAll('.hero-slide').length;

function irParaHeroSlide(idx) {
  var slides = document.querySelectorAll('.hero-slide');
  var dots = document.querySelectorAll('.hero-dot');
  for (var i = 0; i < slides.length; i++) {
    slides[i].classList.remove('active');
    dots[i].classList.remove('active');
  }
  slides[idx].classList.add('active');
  dots[idx].classList.add('active');
  heroSlideAtual = idx;
  reiniciarHeroAutoRotacao();
}

function proximoHeroSlide() {
  var prox = (heroSlideAtual + 1) % heroTotalSlides;
  irParaHeroSlide(prox);
}

function reiniciarHeroAutoRotacao() {
  if (heroTimer) clearInterval(heroTimer);
  heroTimer = setInterval(proximoHeroSlide, 6000);
}

reiniciarHeroAutoRotacao();
