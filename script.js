const openButton = document.getElementById('openLetter');
const envelope = document.getElementById('envelope');
const letterSection = document.getElementById('carta');
const intro = document.getElementById('inicio');
const backToTop = document.getElementById('backToTop');

openButton.addEventListener('click', () => {
  if (envelope.classList.contains('open')) return;
  envelope.classList.add('open');
  openButton.disabled = true;

  window.setTimeout(() => {
    letterSection.classList.add('visible');
    letterSection.setAttribute('aria-hidden', 'false');
    window.setTimeout(() => {
      letterSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 180);
  }, 750);
});

backToTop.addEventListener('click', () => {
  intro.scrollIntoView({ behavior: 'smooth' });
});
