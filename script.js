// ===== Ubah di sini =====
const CONFIG = {
  name: "Ratih",
  code: "300826", // 6 digit
  photos: [
    { src: "photos/1.jpeg", caption: "" },
    { src: "photos/2.jpeg", caption: "" },
    { src: "photos/3.jpeg", caption: "" },
    { src: "photos/4.jpeg", caption: "" },
    { src: "photos/5.jpeg", caption: "" },
    { src: "photos/6.jpeg", caption: "" },
  ],
};
// ========================

const $ = (s) => document.querySelector(s);
const $$ = (s) => document.querySelectorAll(s);

$$(".name").forEach((el) => (el.textContent = CONFIG.name));

function show(id) {
  $$(".screen").forEach((s) => s.classList.toggle("active", s.id === id));
}

// Loading -> passcode
setTimeout(() => show("lock"), 2500);

// Passcode
let input = "";
let unlocked = false;
const dots = $("#dots");
dots.innerHTML = "<span></span>".repeat(CONFIG.code.length);

function renderDots() {
  [...dots.children].forEach((d, i) => d.classList.toggle("filled", i < input.length));
}

function press(key) {
  if (unlocked) return;
  if (key === "del") input = input.slice(0, -1);
  else if (key === "ok") return check();
  else if (input.length < CONFIG.code.length) input += key;
  renderDots();
}

function check() {
  if (input === CONFIG.code) {
    unlocked = true;
    show("gift");
    return;
  }
  const card = $("#lockCard");
  card.classList.remove("shake");
  void card.offsetWidth; // restart animation
  card.classList.add("shake");
  input = "";
  renderDots();
}

$("#keypad").addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (btn) press(btn.dataset.key);
});

document.addEventListener("keydown", (e) => {
  if (!$("#lock").classList.contains("active")) return;
  if (/^\d$/.test(e.key)) press(e.key);
  else if (e.key === "Backspace") press("del");
  else if (e.key === "Enter") {
    e.preventDefault();
    press("ok");
  }
});

// Flowers drawn with SVG, no image files needed
function flower(type) {
  const petals = (n, rx, ry, cy, fill) =>
    Array.from({ length: n }, (_, i) =>
      `<ellipse cx="50" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="#0002" transform="rotate(${(360 / n) * i} 50 50)"/>`
    ).join("");
  const center = (r, fill) => `<circle cx="50" cy="50" r="${r}" fill="${fill}"/>`;
  const art = {
    sunflower: petals(16, 7, 22, 26, "#ffc107") + center(18, "#5d3a1a"),
    daisy: petals(14, 8, 22, 27, "#ffb6d5") + center(11, "#e0568a"),
    blue: petals(6, 18, 24, 26, "#3fa9f5") + center(10, "#173f8a"),
    rose: petals(6, 22, 22, 30, "#ff6f8e") + center(24, "#f4476b") +
      `<path d="M38 50a12 12 0 1 1 24 0a8 8 0 1 1-16 0a4 4 0 1 1 8 0" fill="none" stroke="#ffc0cd" stroke-width="3"/>`,
  };
  return `<svg viewBox="0 0 100 100">${art[type]}</svg>`;
}

function burst() {
  const types = ["sunflower", "daisy", "blue", "rose"];
  const box = $("#burst");
  const rand = (min, max) => Math.random() * (max - min) + min;
  for (let i = 0; i < 110; i++) {
    box.insertAdjacentHTML("beforeend", flower(types[i % types.length]));
    const el = box.lastElementChild;
    el.style.width = `${rand(40, 100)}px`;
    el.style.setProperty("--x", `${rand(-55, 55)}vw`);
    el.style.setProperty("--y", `${rand(-32, 32)}vh`);
    el.style.setProperty("--r", `${rand(-180, 180)}deg`);
    el.style.animationDelay = `${rand(0, 0.4)}s`;
  }
  setTimeout(() => (box.innerHTML = ""), 3200);
}

// Gift -> burst -> main page
$("#giftBox").addEventListener("click", function () {
  this.disabled = true;
  this.classList.add("open");
  setTimeout(burst, 400);
  setTimeout(openMain, 2200);
});

function openMain() {
  show(null);
  $("#main").hidden = false;
  document.body.classList.remove("locked");
  window.scrollTo(0, 0);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) en.target.classList.add("show");
    });
  }, { threshold: 0.1 });
  $$(".reveal").forEach((el) => observer.observe(el));
}

// Candles
const candles = [...$$(".candle")];
function blow(candle) {
  candle.classList.add("out");
  if (candles.every((c) => c.classList.contains("out"))) {
    $("#blowBtn").textContent = "Yeay! Semoga harapanmu terkabul ✨";
    burst();
  }
}
candles.forEach((c) => c.addEventListener("click", () => !c.classList.contains("out") && blow(c)));

// The button blows out the next lit candle
$("#blowBtn").addEventListener("click", () => {
  const next = candles.find((c) => !c.classList.contains("out"));
  if (next) blow(next);
});

// Bouquet messages
$$(".bloom").forEach((b) =>
  b.addEventListener("click", () => {
    $$(".bloom").forEach((x) => x.classList.toggle("active", x === b));
    $("#bloomMsg").textContent = `"${b.dataset.msg}"`;
  })
);

// Gallery
const viewer = $("#viewer");
CONFIG.photos.forEach(({ src, caption }) => {
  const card = document.createElement("button");
  card.className = "polaroid";
  card.innerHTML = `<span class="photo"></span><small></small>`;
  card.querySelector("small").textContent = caption;

  const img = new Image();
  img.onload = () => {
    card.querySelector(".photo").style.backgroundImage = `url("${src}")`;
    card.addEventListener("click", () => {
      viewer.querySelector("img").src = src;
      viewer.querySelector("p").textContent = caption;
      viewer.showModal();
    });
  };
  img.src = src;
  $("#gallery").append(card);
});
viewer.addEventListener("click", () => viewer.close());

// Lagu: mulai saat sentuhan pertama (browser memblokir putar otomatis)
const music = $("#music");
const musicBtn = $("#musicBtn");
music.volume = 0.6;
music.addEventListener("loadedmetadata", () => (musicBtn.hidden = false));
music.addEventListener("play", () => (musicBtn.textContent = "🎵"));
music.addEventListener("pause", () => (musicBtn.textContent = "🔇"));

function startMusic(e) {
  if (e.target === musicBtn) return;
  music.play().then(() => {
    document.removeEventListener("click", startMusic);
    document.removeEventListener("keydown", startMusic);
  }).catch(() => {}); // coba lagi pada sentuhan berikutnya
}
document.addEventListener("click", startMusic);
document.addEventListener("keydown", startMusic);

musicBtn.addEventListener("click", () => {
  document.removeEventListener("click", startMusic);
  document.removeEventListener("keydown", startMusic);
  music.paused ? music.play() : music.pause();
});
