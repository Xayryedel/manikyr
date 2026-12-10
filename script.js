document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    var href = this.getAttribute('href');
    if (href === '#') return;
    var target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

var header = document.getElementById('main-header');
var lastScrollY = window.scrollY;
var ticking = false;

function isMobile() {
  return window.matchMedia('(max-width: 600px)').matches;
}

window.addEventListener('scroll', function () {
  // На мобилке шапку не прячем — она маленькая и только мешает при скрытии
  if (isMobile()) {
    if (header.classList.contains('hidden')) {
      header.classList.remove('hidden');
    }
    return;
  }

  if (!ticking) {
    window.requestAnimationFrame(function () {
      var currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        header.classList.add('hidden');
      } else {
        header.classList.remove('hidden');
      }

      lastScrollY = currentScrollY;
      ticking = false;
    });
    ticking = true;
  }
});

// Если пользователь меняет ориентацию/размер — сбрасываем скрытие на мобилке
window.addEventListener('resize', function () {
  if (isMobile()) {
    header.classList.remove('hidden');
  }
});