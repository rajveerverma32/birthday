const modalElement = document.getElementById('messageModal');
const modal = bootstrap.Modal.getOrCreateInstance(modalElement);

const messageCard = document.getElementById('messageCard');
const celebrateBtn = document.getElementById('celebrateBtn');
const noteBtn = document.getElementById('noteBtn');
const scrollPhotosBtn = document.getElementById('scrollPhotosBtn');
const scrollWishBtn = document.getElementById('scrollWishBtn');
const heroCarousel = document.getElementById('heroCarousel');

function scrollToElement(selector) {
  const target = document.querySelector(selector);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

celebrateBtn?.addEventListener('click', () => {
  modal.show();
});

noteBtn?.addEventListener('click', () => {
  modal.show();
});

scrollPhotosBtn?.addEventListener('click', () => {
  scrollToElement('.photo-grid');
});

scrollWishBtn?.addEventListener('click', () => {
  scrollToElement('#messageCard');
});

messageCard?.addEventListener('click', () => {
  modal.show();
});

if (heroCarousel) {
  heroCarousel.addEventListener('click', () => {
    const carousel = bootstrap.Carousel.getOrCreateInstance(heroCarousel);
    carousel.next();
  });
}

const confettiPalette = ['#ffcf56', '#ff7da5', '#66e3ff', '#ffffff'];
const confettiLayer = document.createElement('div');
confettiLayer.className = 'floating-confetti';
confettiLayer.setAttribute('aria-hidden', 'true');
document.body.appendChild(confettiLayer);

for (let index = 0; index < 22; index += 1) {
  const piece = document.createElement('span');
  const size = 8 + Math.random() * 10;
  piece.style.cssText = `
    position: fixed;
    left: ${Math.random() * 100}vw;
    top: ${Math.random() * 100}vh;
    width: ${size}px;
    height: ${size * 0.7}px;
    border-radius: ${Math.random() > 0.5 ? '999px' : '4px'};
    background: ${confettiPalette[index % confettiPalette.length]};
    opacity: 0.5;
    filter: blur(0.15px);
    transform: rotate(${Math.random() * 360}deg);
    animation: drift ${8 + Math.random() * 10}s linear infinite;
    animation-delay: -${Math.random() * 10}s;
    pointer-events: none;
  `;
  confettiLayer.appendChild(piece);
}

const style = document.createElement('style');
style.textContent = `
  @keyframes drift {
    0% { transform: translate3d(0, 0, 0) rotate(0deg); }
    50% { transform: translate3d(24px, -40px, 0) rotate(180deg); }
    100% { transform: translate3d(-10px, -100vh, 0) rotate(360deg); }
  }
`;
document.head.appendChild(style);
