const notes = [
  "Bibi, you are my calm place, my favorite smile, and the softest part of every day.",
  "If love had a color, I think it would look exactly like your favorite shade of pink.",
  "I hope you know how deeply you are cared for, in loud ways and quiet ways.",
  "You make simple days feel like something worth remembering.",
  "Every version of my future looks better with you in it, bibi.",
  "Bibi, ikaw ang pinaka-paborito kong pahinga."
];

const startDate = new Date("2025-12-30T00:00:00");
const loveNote = document.querySelector("#loveNote");
const newNoteButton = document.querySelector("#newNoteButton");
const gardenMessage = document.querySelector("#gardenMessage");
const gardenFlowers = document.querySelectorAll(".garden-flower");
const surpriseButton = document.querySelector("#surpriseButton");
const surpriseMessage = document.querySelector("#surpriseMessage");
const petalField = document.querySelector(".petal-field");
const counterValues = document.querySelectorAll("#loveCounter [data-unit]");

let noteIndex = 0;

function showNextNote() {
  noteIndex = (noteIndex + 1) % notes.length;
  loveNote.animate(
    [
      { opacity: 0, transform: "translateY(10px)" },
      { opacity: 1, transform: "translateY(0)" }
    ],
    { duration: 320, easing: "ease-out" }
  );
  loveNote.textContent = notes[noteIndex];
}

function createPetal(delay = 0) {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.setProperty("--drift", `${Math.random() * 220 - 110}px`);
  petal.style.animationDuration = `${5 + Math.random() * 4}s`;
  petal.style.animationDelay = `${delay}s`;
  petalField.appendChild(petal);
  petal.addEventListener("animationend", () => petal.remove());
}

function petalBurst(count = 28) {
  for (let index = 0; index < count; index += 1) {
    createPetal(index * 0.025);
  }
}

function updateCounter() {
  const now = new Date();
  const elapsed = Math.max(0, now - startDate);
  const totalSeconds = Math.floor(elapsed / 1000);
  const values = {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60
  };

  counterValues.forEach((item) => {
    item.textContent = values[item.dataset.unit].toLocaleString();
  });
}

newNoteButton.addEventListener("click", showNextNote);

gardenFlowers.forEach((flower) => {
  flower.addEventListener("click", () => {
    gardenFlowers.forEach((item) => item.classList.remove("is-open"));
    flower.classList.add("is-open");
    gardenMessage.textContent = flower.dataset.message;
    petalBurst(8);
  });
});

surpriseButton.addEventListener("click", () => {
  document.body.classList.remove("bloom-flash");
  void document.body.offsetWidth;
  document.body.classList.add("bloom-flash");
  surpriseMessage.textContent =
    "This whole page is saying what I always mean, bibi: mahal kita.";
  petalBurst(46);
});

updateCounter();
setInterval(updateCounter, 1000);
setInterval(() => createPetal(), 1800);
