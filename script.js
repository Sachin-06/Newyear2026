// script.js - interactions and hearts
(function() {
  const btn = document.getElementById('surpriseBtn');
  const msg = document.getElementById('message');

  // Reveal message with smooth animation
  btn.addEventListener('click', () => {
    if (msg.hasAttribute('hidden')) {
      msg.removeAttribute('hidden');
      btn.setAttribute('aria-expanded', 'true');
      // minor haptic-like feedback on mobile (visual)
      btn.style.transform = 'scale(0.98)';
      setTimeout(() => (btn.style.transform = ''), 150);
    }
  });

  // Floating hearts generation
  const heartsLayer = document.getElementById('hearts-layer');
  const HEARTS_COUNT = 24; // subtle amount

  function random(min, max) { return Math.random() * (max - min) + min; }

  function spawnHeart() {
    const h = document.createElement('div');
    h.className = 'heart';
    const size = random(10, 22);
    h.style.width = `${size}px`;
    h.style.height = `${size}px`;
    h.style.left = `${random(0, 100)}vw`;
    h.style.bottom = '-20px';
    h.style.animationDuration = `${random(6, 12)}s`;
    h.style.animationDelay = `${random(0, 4)}s`;
    h.style.opacity = `${random(0.6, 0.95)}`;
    heartsLayer.appendChild(h);

    // auto-remove to avoid DOM bloat
    const lifespan = (parseFloat(h.style.animationDuration) + parseFloat(h.style.animationDelay)) * 1000;
    setTimeout(() => h.remove(), lifespan + 200);
  }

  // Seed some hearts initially
  for (let i = 0; i < HEARTS_COUNT; i++) {
    spawnHeart();
  }
  // Continue spawning gently (store interval id so we can clear it for reduced motion users)
  const spawnInterval = setInterval(spawnHeart, 1500);

  // Accessibility: reduce motion preference
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  function handleMotionPreference() {
    if (mediaQuery.matches) {
      // Stop spawning additional hearts if user prefers reduced motion
      clearInterval(spawnInterval);
      // And remove existing after a short delay
      setTimeout(() => {
        document.querySelectorAll('.heart').forEach(el => el.remove());
      }, 300);
    }
  }
  mediaQuery.addEventListener?.('change', handleMotionPreference);
  handleMotionPreference();

  // Optional: Auto-generate QR code (instructions only; implementation hook)
  // If you later include qrcode.min.js locally, you can do:
  // const qr = new QRCode(document.getElementById('qrContainer'), {
  //   text: window.location.href,
  //   width: 128,
  //   height: 128,
  //   colorDark : '#ff2b74',
  //   colorLight : '#ffffff',
  //   correctLevel : QRCode.CorrectLevel.H
  // });
})();