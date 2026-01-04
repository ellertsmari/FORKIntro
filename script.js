const slides = Array.from(document.querySelectorAll('.slide'));
const deck = document.getElementById('deck');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
const counter = document.getElementById('counter');
const title = document.getElementById('slide-title');
const progressBar = document.getElementById('progress-bar');
const egg = document.getElementById('easter-egg');

let index = 0;
let eggTimer;
let keyBuffer = '';
const secret = 'arch';

const setActiveSlide = (nextIndex) => {
  if (nextIndex < 0) {
    nextIndex = slides.length - 1;
  }
  if (nextIndex >= slides.length) {
    nextIndex = 0;
  }

  slides[index].classList.remove('active');
  slides[nextIndex].classList.add('active');

  slides.forEach((slide, idx) => {
    slide.setAttribute('aria-hidden', idx !== nextIndex);
  });

  index = nextIndex;
  const label = slides[index].dataset.title || `Glæra ${index + 1}`;
  title.textContent = label;
  counter.textContent = `${index + 1} / ${slides.length}`;
  progressBar.style.width = `${((index + 1) / slides.length) * 100}%`;
};

const showEgg = () => {
  egg.classList.add('show');
  clearTimeout(eggTimer);
  eggTimer = setTimeout(() => {
    egg.classList.remove('show');
  }, 8000);
};

prevBtn.addEventListener('click', () => setActiveSlide(index - 1));
nextBtn.addEventListener('click', () => setActiveSlide(index + 1));

let touchStartX = null;
deck.addEventListener('touchstart', (event) => {
  if (event.touches.length > 1) return;
  touchStartX = event.touches[0].clientX;
});

deck.addEventListener('touchend', (event) => {
  if (touchStartX === null) return;
  const diff = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(diff) > 50) {
    setActiveSlide(diff < 0 ? index + 1 : index - 1);
  }
  touchStartX = null;
});

document.addEventListener('keydown', (event) => {
  if (event.target.matches('input, textarea')) return;

  if (event.key === 'ArrowRight' || event.key === ' ' || event.key === 'Spacebar') {
    event.preventDefault();
    setActiveSlide(index + 1);
  }

  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    setActiveSlide(index - 1);
  }

  if (event.key === 'Home') {
    setActiveSlide(0);
  }

  if (event.key === 'End') {
    setActiveSlide(slides.length - 1);
  }

  if (event.key.length === 1) {
    keyBuffer = (keyBuffer + event.key.toLowerCase()).slice(-secret.length);
    if (keyBuffer === secret) {
      showEgg();
    }
  }
});

setActiveSlide(0);
