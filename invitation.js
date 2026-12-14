// Start playback within the opening click so mobile browsers permit audio.
const invitationMusic = document.getElementById('invitation-music');
const musicToggle = document.getElementById('music-toggle');
const musicLabel = document.getElementById('music-label');
invitationMusic.volume = 0.35;
function updateMusicControl() {
  const playing = !invitationMusic.paused;
  musicToggle.setAttribute('aria-pressed', String(playing));
  musicToggle.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
  musicToggle.classList.toggle('is-playing', playing);
  musicLabel.textContent = playing ? 'Music on' : 'Play music';
}
function startMusic() {
  const playback = invitationMusic.play();
  if (playback) playback.catch(() => updateMusicControl());
}
musicToggle.addEventListener('click', () => {
  if (invitationMusic.paused) startMusic();
  else invitationMusic.pause();
});
invitationMusic.addEventListener('play', updateMusicControl);
invitationMusic.addEventListener('pause', updateMusicControl);
invitationMusic.addEventListener('error', () => {
  musicLabel.textContent = 'Music unavailable';
  musicToggle.setAttribute('aria-label', 'Background music could not be loaded');
  musicToggle.classList.remove('is-playing');
  musicToggle.disabled = true;
});

// The invitation remains directly accessible if JavaScript is unavailable.
const openingScreen = document.getElementById('invitation-opening');
const openInvitationButton = document.getElementById('open-invitation');
const invitationContent = document.getElementById('wedding-invitation');
openingScreen.hidden = false;
invitationContent.inert = true;
document.body.classList.add('invitation-closed');
openInvitationButton.focus({ preventScroll: true });
let openingStarted = false;
function openInvitation() {
  if (openingStarted) return;
  openingStarted = true;
  startMusic();
  openInvitationButton.setAttribute('aria-label', 'Opening your invitation');
  openingScreen.classList.add('is-opening');
  const finishOpening = () => {
    openingScreen.hidden = true;
    musicToggle.hidden = false;
    invitationContent.inert = false;
    document.body.classList.remove('invitation-closed');
    invitationContent.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
    invitationContent.classList.add('invitation-revealed');
  };
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) finishOpening();
  else window.setTimeout(finishOpening, 2700);
}
openInvitationButton.addEventListener('click', openInvitation);
openingScreen.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') openInvitation();
  if (event.key === 'Tab') { event.preventDefault(); openInvitationButton.focus(); }
});

// Explicit IST offset keeps the countdown consistent for guests worldwide.
const weddingTime = Date.parse('2027-01-27T09:40:00+05:30');
const countdownFields = ['days', 'hours', 'minutes', 'seconds'].map((id) => document.getElementById(id));
function updateCountdown() {
  const remaining = Math.max(0, Math.floor((weddingTime - Date.now()) / 1000));
  const values = [Math.floor(remaining / 86400), Math.floor(remaining % 86400 / 3600), Math.floor(remaining % 3600 / 60), remaining % 60];
  countdownFields.forEach((field, index) => { field.textContent = String(values[index]).padStart(2, '0'); });
  if (remaining === 0) document.querySelector('.countdown').setAttribute('aria-label', 'The wedding day has arrived.');
}
updateCountdown();
setInterval(updateCountdown, 1000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) updateCountdown(); });

// Reveal only when observation is supported; content stays visible without JS.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const revealElements = document.querySelectorAll('.families > div, .celebration-block, .portrait, footer');
if ('IntersectionObserver' in window && !motionPreference.matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal-ready');
        entry.target.classList.remove('reveal-pending');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  revealElements.forEach((element) => {
    element.classList.add('reveal-pending');
    observer.observe(element);
  });
  motionPreference.addEventListener('change', (event) => {
    if (event.matches) {
      observer.disconnect();
      revealElements.forEach((element) => element.classList.remove('reveal-pending'));
    }
  });
}

const progressBar = document.querySelector('.reading-progress');
let progressQueued = false;
function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
  progressBar.style.transform = `scaleX(${progress})`;
  progressQueued = false;
}
window.addEventListener('scroll', () => {
  if (!progressQueued) {
    progressQueued = true;
    window.requestAnimationFrame(updateProgress);
  }
}, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();
