// =========================================================
// Sumanth & Nanditha — invitation behaviour
// =========================================================

// Muhurtham: Sunday 28 Feb 2027, 12:20 PM IST
const MUHURTHAM = new Date("2027-02-28T12:20:00+05:30");

// ---------- Kannada translations ----------
// English text lives in index.html (default). Each data-i18n key below replaces it in Kannada.
const KN = {
  coverLabel: "ಶುಭ ವಿವಾಹ",
  coverNames: "ಸುಮಂತ್ &amp; ನಂದಿತಾ",
  coverDate: "28 ಫೆಬ್ರವರಿ 2027",
  coverVenue: "ಜಿ.ಎಸ್.ಬಿ. ಸಭಾಭವನ, ಸಾಯಿಬ್ರಕಟ್ಟೆ, ಕರ್ನಾಟಕ",
  openBtn: "ಆಮಂತ್ರಣ ತೆರೆಯಿರಿ",

  invocation: "|| ಶ್ರೀ ಕಾತ್ಯಾಯನಿ ಬಾಣೇಶ್ವರಾಯ ನಮಃ ||",
  groomShort: "ಸುಮಂತ್",
  brideShort: "ನಂದಿತಾ",
  heroInvite: "ಗುರುಹಿರಿಯರ ಆಶೀರ್ವಾದದೊಂದಿಗೆ ನಡೆಯಲಿರುವ ನಮ್ಮ ಶುಭ ವಿವಾಹಕ್ಕೆ ತಾವು ಕುಟುಂಬ ಸಮೇತರಾಗಿ ಆಗಮಿಸಬೇಕೆಂದು ಆದರದ ಆಮಂತ್ರಣ",
  heroDate: "ಭಾನುವಾರ, 28 ಫೆಬ್ರವರಿ 2027 · ಮಧ್ಯಾಹ್ನ 12:20",
  heroVenue: "ಸ್ಥಳ: ಜಿ.ಎಸ್.ಬಿ. ಸಭಾಭವನ, ಸಾಯಿಬ್ರಕಟ್ಟೆ, ಉಡುಪಿ, ಕರ್ನಾಟಕ",
  addCalendar: "ಕ್ಯಾಲೆಂಡರ್‌ಗೆ ಸೇರಿಸಿ",
  calApple: "ಆ್ಯಪಲ್ / ಐಫೋನ್ ಕ್ಯಾಲೆಂಡರ್",
  calGoogle: "ಗೂಗಲ್ ಕ್ಯಾಲೆಂಡರ್",

  coupleTitle: "ವಧು-ವರರು",
  coupleSub: "ಎರಡು ಕುಟುಂಬಗಳು, ಹಲವು ಆಶೀರ್ವಾದಗಳು, ಒಂದು ಸುಂದರ ಸಂಭ್ರಮ.",
  groomName: "ಸುಮಂತ್ ಪ್ರಭು",
  groomParents: '<span class="parents">ಶುಭಾ ಪ್ರಭು ಮತ್ತು ಸತೀಶ್ ಪ್ರಭು</span><span class="label">ಇವರ ಸುಪುತ್ರ</span>',
  brideName: "ನಂದಿತಾ ಹೆಗ್ಡೆ",
  brideParents: '<span class="parents">ಗೀತಾ ಹೆಗ್ಡೆ ಮತ್ತು ಗಣೇಶ್ ಹೆಗ್ಡೆ</span><span class="label">ಇವರ ಸುಪುತ್ರಿ</span>',

  cdTitle: "ಶುಭ ಮುಹೂರ್ತಕ್ಕೆ ಇನ್ನು",
  days: "ದಿನಗಳು",
  hours: "ಗಂಟೆಗಳು",
  minutes: "ನಿಮಿಷಗಳು",
  seconds: "ಸೆಕೆಂಡುಗಳು",
  cdDone: "ಇಂದು ಶುಭ ದಿನ!",
  cdTarget: "ಭಾನುವಾರ, 28 ಫೆಬ್ರವರಿ 2027 · ಮಧ್ಯಾಹ್ನ 12:20",

  journeyTitle: "ವಿವಾಹ ಸಂಭ್ರಮ",
  journeySub: "ಪ್ರತಿ ಶಾಸ್ತ್ರದಲ್ಲೂ ನಮ್ಮೊಂದಿಗಿರಿ, ಶುಭ ಮುಹೂರ್ತದವರೆಗೆ.",
  ev1Name: "ಹಳದಿ ಶಾಸ್ತ್ರ",
  ev1When: "ಗುರುವಾರ, 25 ಫೆಬ್ರವರಿ 2027 · ಬೆಳಿಗ್ಗೆ 11:00 ರಿಂದ",
  ev2Name: "ಮೆಹೆಂದಿ ಶಾಸ್ತ್ರ",
  ev2When: "ಶುಕ್ರವಾರ, 26 ಫೆಬ್ರವರಿ 2027 · ಸಂಜೆ 4:00 ರಿಂದ",
  ev3Name: "ಸಂಗೀತ್",
  ev3When: "ಶನಿವಾರ, 27 ಫೆಬ್ರವರಿ 2027 · ಸಂಜೆ 6:00 ರಿಂದ",
  ev4Name: "ಶುಭ ಮುಹೂರ್ತ",
  ev4When: "ಭಾನುವಾರ, 28 ಫೆಬ್ರವರಿ 2027 · ಮಧ್ಯಾಹ್ನ 12:20",
  venueHome: "ವರನ ನಿವಾಸ",
  venueHall: "ಜಿ.ಎಸ್.ಬಿ. ಸಭಾಭವನ, ಸಾಯಿಬ್ರಕಟ್ಟೆ",
  viewMap: "ನಕ್ಷೆ ನೋಡಿ",

  galleryTitle: "ನಮ್ಮ ನೆನಪುಗಳು",
  gallerySub: "ನಮ್ಮನ್ನು ಇಲ್ಲಿಯವರೆಗೆ ಕರೆತಂದ ಪುಟ್ಟ ಕ್ಷಣಗಳು.",

  footerAwait: "ತಮ್ಮ ಆಗಮನವನ್ನು",
  footerBless: "ಹಾಗೂ ಆಶೀರ್ವಾದವನ್ನು ಬಯಸುತ್ತೇವೆ",
  footerFamily: "ಪ್ರೀತಿಯಿಂದ — ಪ್ರಭು ಮತ್ತು ಹೆಗ್ಡೆ ಕುಟುಂಬಗಳು",
};

const TITLES = {
  en: document.title,
  kn: "ಸುಮಂತ್ & ನಂದಿತಾ — ವಿವಾಹ ಆಮಂತ್ರಣ · 28 ಫೆಬ್ರವರಿ 2027",
};

// ---------- Language switching ----------
const i18nEls = [...document.querySelectorAll("[data-i18n]")];
i18nEls.forEach((el) => (el.dataset.en = el.innerHTML)); // remember English originals

function setLanguage(lang) {
  document.documentElement.lang = lang;
  i18nEls.forEach((el) => {
    const kn = KN[el.dataset.i18n];
    el.innerHTML = lang === "kn" && kn ? kn : el.dataset.en;
  });
  document.title = TITLES[lang];
  document.querySelectorAll(".lang-toggle button").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang))
  );
  try { localStorage.setItem("invite-lang", lang); } catch {}
}

document.querySelectorAll(".lang-toggle button").forEach((btn) =>
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang))
);

// English is the default; only restore Kannada if this visitor chose it before.
let saved = null;
try { saved = localStorage.getItem("invite-lang"); } catch {}
if (saved === "kn") setLanguage("kn");

// ---------- Background music ----------
const MUSIC_URL = "assets/music.mp3";
const audio = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");

if (MUSIC_URL) {
  if (MUSIC_URL.startsWith("data:audio/")) {
    const b64 = MUSIC_URL.split(",")[1];
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    audio.src = URL.createObjectURL(new Blob([bytes], { type: "audio/mpeg" }));
  } else {
    audio.src = MUSIC_URL;
  }
  audio.volume = 0.7;
}

function setMusicUI(playing) {
  musicBtn.classList.toggle("is-playing", playing);
  musicBtn.setAttribute("aria-pressed", String(playing));
  musicBtn.setAttribute("aria-label", playing ? "Mute background music" : "Unmute background music");
}

function playMusic() {
  if (!MUSIC_URL) return;
  audio.muted = false;
  audio.play().then(() => setMusicUI(true)).catch(() => setMusicUI(false));
}
function pauseMusic() {
  audio.pause();
  setMusicUI(false);
}
musicBtn.addEventListener("click", () => (audio.paused ? playMusic() : pauseMusic()));
audio.addEventListener("play", () => setMusicUI(true));
audio.addEventListener("pause", () => setMusicUI(false));

// ---------- Opening cover ----------
const cover = document.getElementById("cover");
document.getElementById("open-invitation").addEventListener("click", () => {
  cover.classList.add("is-open");
  document.body.classList.remove("is-locked");
  playMusic();
  setTimeout(() => cover.setAttribute("hidden", ""), 1200);
  // reveal hero content immediately
  document.querySelectorAll(".hero .reveal").forEach((el) => el.classList.add("is-in"));
});

// ---------- Countdown ----------
const cd = {
  days: document.getElementById("cd-days"),
  hours: document.getElementById("cd-hours"),
  minutes: document.getElementById("cd-minutes"),
  seconds: document.getElementById("cd-seconds"),
};
function setUnit(el, v) {
  if (el.textContent === v) return;
  el.textContent = v;
  el.classList.remove("tick");
  void el.offsetWidth;
  el.classList.add("tick");
}
function tick() {
  const diff = MUHURTHAM - Date.now();
  if (diff <= 0) {
    document.getElementById("countdown-timer").hidden = true;
    document.getElementById("countdown-done").hidden = false;
    clearInterval(timer);
    return;
  }
  const s = Math.floor(diff / 1000);
  setUnit(cd.days, String(Math.floor(s / 86400)));
  setUnit(cd.hours, String(Math.floor((s % 86400) / 3600)).padStart(2, "0"));
  setUnit(cd.minutes, String(Math.floor((s % 3600) / 60)).padStart(2, "0"));
  setUnit(cd.seconds, String(s % 60).padStart(2, "0"));
}
const timer = setInterval(tick, 1000);
tick();

// ---------- Add to Calendar menu (Apple/iPhone .ics + Google Calendar) ----------
const calBtn = document.getElementById("add-to-calendar");
const calMenu = document.getElementById("cal-menu");
if (calBtn && calMenu) {
  calBtn.addEventListener("click", () => {
    const open = calMenu.hidden;
    calMenu.hidden = !open;
    calBtn.setAttribute("aria-expanded", String(open));
  });
}

// ---------- Scroll reveal ----------
const io = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
  }),
  { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

// ---------- Scroll-driven footsteps animation ----------
const stepGroups = [...document.querySelectorAll(".steps")].map((group) => ({
  el: group,
  feet: [...group.querySelectorAll(".step-foot")],
}));

let stepsRaf = 0;
function updateFootsteps() {
  stepsRaf = 0;
  const vh = window.innerHeight || 800;
  const startY = vh * 0.84;
  const endY = vh * 0.36;
  stepGroups.forEach(({ el, feet }) => {
    const rect = el.getBoundingClientRect();
    // progress 0 -> 1 as the trail travels from bottom-fifth to upper-middle of viewport
    const total = rect.height + (startY - endY);
    const passed = startY - rect.top;
    const progress = Math.max(0, Math.min(1, passed / Math.max(1, total)));
    const count = feet.length;
    feet.forEach((foot, idx) => {
      const threshold = (idx + 0.45) / (count + 0.35);
      foot.classList.toggle("is-stepped", progress >= threshold);
    });
  });
}
function onScrollSteps() {
  if (!stepsRaf) stepsRaf = requestAnimationFrame(updateFootsteps);
}
window.addEventListener("scroll", onScrollSteps, { passive: true });
window.addEventListener("resize", onScrollSteps, { passive: true });
updateFootsteps();

// ---------- Gallery lightbox ----------
const items = [...document.querySelectorAll(".gallery-item img")];
const lb = document.getElementById("lightbox");
const lbImg = document.getElementById("lb-img");
const lbCount = document.getElementById("lb-count");
let current = 0;

function show(i) {
  current = (i + items.length) % items.length;
  lbImg.src = items[current].src;
  lbImg.alt = items[current].alt;
  lbCount.textContent = `${current + 1} / ${items.length}`;
}
items.forEach((img, i) =>
  img.parentElement.addEventListener("click", () => { show(i); lb.showModal(); })
);
document.getElementById("lb-close").addEventListener("click", () => lb.close());
document.getElementById("lb-prev").addEventListener("click", () => show(current - 1));
document.getElementById("lb-next").addEventListener("click", () => show(current + 1));
lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
document.addEventListener("keydown", (e) => {
  if (!lb.open) return;
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});
let touchX = null;
lb.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
  touchX = null;
});
