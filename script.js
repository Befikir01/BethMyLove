/* /=========================================================
   EDIT THESE LISTS. Everything else just works.
   ========================================================= */

// 3. PHOTOS: drop your files in the photos/ folder and list them here.
//    Tip: resize to ~1200px wide and save as JPG (quality ~75) so it loads fast on phones.
const photos = [
  { src: "src/images/photo1.jpg", caption: "You being cute again 🤍" },
  { src: "src/images/photo2.jpg", caption: "God you look perfect 😭" },
  { src: "src/images/photo3.jpg", caption: "Shish Baddie 🥵" },
  { src: "src/images/photo4.jpg", caption: "This Smile ✨" },
  {
    src: "src/images/photo5.jpg",
    caption: "Eyes that i fall in love everyday 👀",
  },
  { src: "src/images/photo6.jpg", caption: "Just give me a kiss ♡" },
  { src: "src/images/photo7.jpg", caption: "You look just perfect 💖" },
  { src: "src/images/photo8.jpg", caption: "How much i love this picture 📷" },
];

// 6. REASONS: one per little note. Be specific, the sillier the better.
const reasons = [
  "Your laugh i swear hearing you laugh is one of my favorite things ever, Even on my worst days it somehow makes everything feel a little better",
  "Your voice i don't think I'll ever get tired of hearing it especially when I'm missing you",
  "The way you care even the smallest gestures from you mean more to me than you probably realize",
  "Your imperfections i don't need you to be perfect i love that you're human, real, and beautifully yourself",
  "The way you make me miss you even after talking to you somehow I still find myself wishing I could spend a little more time with you",
  "Your eyes there's something about them that makes it really hard to look away",
  "Every little part of you Your body, your pretty feet, your hands, your lips, your hair, your belly, and your neck i swear i love every inch of you and there's not a single part of you i wouldn't want to hold, kiss, or admire ❤️",
  "Simply because you're you beyond your looks, your voice, your smile, and everything else i love the person you are ♡",
];

// The opening line that types itself out
const introText = "ማርያምን አላቅም እንዴት መናገር እንዳለብኝ ግን በጣም አፈቅርሻለው እማየ 💕";

/* ========================================================= */
const $ = (id) => document.getElementById(id);

// ---- 1. Opening: typing + floating hearts + open button
let i = 0;
const typer = setInterval(() => {
  $("typed").textContent = introText.slice(0, ++i);
  if (i >= introText.length) {
    clearInterval(typer);
    $("openBtn").hidden = false;
  }
}, 70);

function floatHeart(chars = ["♡", "♥"]) {
  const h = document.createElement("span");
  h.textContent = chars[Math.floor(Math.random() * chars.length)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = 14 + Math.random() * 26 + "px";
  h.style.animationDuration = 5 + Math.random() * 5 + "s";
  $("hearts").appendChild(h);
  setTimeout(() => h.remove(), 10000);
}
const drift = setInterval(floatHeart, 900);

$("openBtn").onclick = () => {
  clearInterval(drift);
  $("content").hidden = false;
  $("letter").scrollIntoView({ behavior: "smooth" });
};

// ---- 3. Gallery + lightbox
const box = $("lightbox"),
  boxImg = box.querySelector("img"),
  boxCap = box.querySelector("figcaption");
let current = 0;

photos.forEach((p, n) => {
  const b = document.createElement("button");
  b.className = "polaroid";
  b.style.setProperty("--tilt", (n % 2 ? 1 : -1) * (1 + ((n * 7) % 4)) + "deg");
  b.innerHTML = `<img src="${p.src}" alt="${p.caption}" loading="lazy"><span>${p.caption}</span>`;
  b.onclick = () => show(n);
  $("gallery").appendChild(b);
});

function show(n) {
  current = (n + photos.length) % photos.length;
  boxImg.src = photos[current].src;
  boxCap.textContent = photos[current].caption;
  box.hidden = false;
}
box.querySelector(".close").onclick = () => (box.hidden = true);
box.querySelector(".prev").onclick = () => show(current - 1);
box.querySelector(".next").onclick = () => show(current + 1);
box.onclick = (e) => {
  if (e.target === box) box.hidden = true;
};
document.addEventListener("keydown", (e) => {
  if (box.hidden) return;
  if (e.key === "Escape") box.hidden = true;
  if (e.key === "ArrowLeft") show(current - 1);
  if (e.key === "ArrowRight") show(current + 1);
});
let startX = 0; // swipe on phones
box.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX));
box.addEventListener("touchend", (e) => {
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
});

// ---- 4. Video reveal
$("envelope").onclick = () => {
  $("envelope").hidden = true;
  $("videoBox").hidden = false;
  for (let k = 0; k < 12; k++) setTimeout(() => floatHeart(["♥"]), k * 80);
};

// ---- 5. Song
const audio = $("audio"),
  vinyl = $("vinyl"),
  bars = document.querySelector(".bars");
vinyl.onclick = () => {
  if (audio.paused) {
    audio
      .play()
      .catch(
        () =>
          ($("songHint").textContent = "add your song to media/our-song.mp3"),
      );
  } else audio.pause();
};
audio.onplay = () => {
  vinyl.classList.add("playing");
  bars.classList.add("on");
  $("songHint").textContent = "tap to pause";
};
audio.onpause = () => {
  vinyl.classList.remove("playing");
  bars.classList.remove("on");
  $("songHint").textContent = "tap the record";
};

// ---- 6. Reasons
const opened = new Set();
$("total").textContent = reasons.length;
reasons.forEach((text, n) => {
  const b = document.createElement("button");
  b.className = "note";
  b.style.setProperty("--tilt", (n % 2 ? 1 : -1) * (2 + ((n * 5) % 5)) + "deg");
  b.onclick = () => {
    b.textContent = text;
    b.classList.add("open");
    opened.add(n);
    $("found").textContent = opened.size;
    if (opened.size === reasons.length) {
      $("locked").hidden = true;
      $("moreBtn").hidden = false;
    }
  };
  $("notes").appendChild(b);
});

// ---- 7. Finale
$("moreBtn").onclick = () => {
  $("moreBtn").hidden = true;
  $("question").hidden = false;
};

// The "no" button runs away (it can't be tapped, sorry!)
const noLines = [
  "no",
  "are you sure?",
  "try again ♡",
  "nope, not allowed",
  "just say yes",
  "pleeease?",
];
let dodges = 0;
function dodge(e) {
  e.preventDefault();
  dodges++;
  $("no").textContent = noLines[dodges % noLines.length];
  const x = (Math.random() - 0.5) * Math.min(260, innerWidth - 120);
  const y = (Math.random() - 0.5) * 160;
  $("no").style.transform = `translate(${x}px, ${y}px)`;
  $("yes").style.transform = `scale(${Math.min(1 + dodges * 0.12, 1.8)})`;
}
$("no").addEventListener("pointerenter", dodge);
$("no").addEventListener("touchstart", dodge);
$("no").addEventListener("click", dodge);

$("yes").onclick = () => {
  $("question").hidden = true;
  $("final").hidden = false;
  for (let k = 0; k < 60; k++)
    setTimeout(() => floatHeart(["♥", "♡", "💗"]), k * 70);
};
