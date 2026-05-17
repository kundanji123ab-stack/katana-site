const intro = document.getElementById('intro');
const home = document.getElementById('home');
const startBtn = document.getElementById('startExperience');
const rainAudio = document.getElementById('rainAudio');
const thunderAudio = document.getElementById('thunderAudio');
const cursorGlow = document.getElementById('cursorGlow');

const revealElements = () => {
  document.querySelectorAll('.reveal').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), i * 140);
  });
};

const runIntro = async () => {
  try {
    rainAudio.volume = 0.4;
    thunderAudio.volume = 0.45;
    await rainAudio.play();
    setTimeout(() => thunderAudio.play(), 1600);
  } catch (_) {
    // autoplay blocked until click; continue visual intro
  }

  setTimeout(() => intro.classList.add('slash-hit'), 5200);

  setTimeout(() => {
    intro.style.transition = 'opacity .9s ease, filter .9s ease';
    intro.style.opacity = '0';
    intro.style.filter = 'blur(8px)';
    home.classList.remove('hidden');
    home.style.transition = 'opacity .9s ease';
    home.style.opacity = '1';
    revealElements();
  }, 5700);

  setTimeout(() => {
    intro.remove();
  }, 6800);
};

startBtn.addEventListener('click', () => {
  startBtn.remove();
  runIntro();
});

document.addEventListener('mousemove', (e) => {
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroBg = document.querySelector('.hero-bg');
  if (heroBg) heroBg.style.transform = `translateY(${scrolled * 0.15}px)`;
});
