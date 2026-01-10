/* SCREEN CONTROL */
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

/* WORDLE */
const ANSWER = "sloth";
let currentRow = 0;
const board = document.getElementById("board");

for (let i = 0; i < 6; i++) {
  const row = document.createElement("div");
  row.className = "row";
  for (let j = 0; j < 5; j++) {
    const tile = document.createElement("div");
    tile.className = "tile";
    row.appendChild(tile);
  }
  board.appendChild(row);
}

function submitGuess() {
  const input = document.getElementById("guessInput");
  const guess = input.value.toLowerCase();
  if (guess.length !== 5) return;

  const rowTiles = board.children[currentRow].children;
  let answer = ANSWER.split("");

  for (let i = 0; i < 5; i++) {
    rowTiles[i].textContent = guess[i];
    if (guess[i] === answer[i]) {
      rowTiles[i].classList.add("green");
      answer[i] = null;
    }
  }

  for (let i = 0; i < 5; i++) {
    if (!rowTiles[i].classList.contains("green")) {
      rowTiles[i].classList.add(answer.includes(guess[i]) ? "yellow" : "gray");
    }
  }

  input.value = "";
  currentRow++;

  if (guess === ANSWER) {
    setTimeout(() => showScreen("screen-photos-1"), 1500);
  }
}

/* PHOTOS */
function loadPhotos(container, start, count) {
  for (let i = start; i < start + count; i++) {
    const img = document.createElement("img");
    img.src = `photos/${i}.jpg`;
    img.style.setProperty("--tilt", `${Math.random() * 10 - 5}deg`);
    container.appendChild(img);
  }
}

loadPhotos(document.getElementById("photos1"), 1, 9);
loadPhotos(document.getElementById("photos2"), 10, 9);
loadPhotos(document.getElementById("fullGallery"), 1, 18);

function goToConnections() {
  showScreen("screen-connections");
}

function goToGallery() {
  showScreen("screen-gallery");
}

/* CONNECTIONS */
const categories = [
  { name: "Things that remind me of you", words: ["Coffee","Disney","Sunflower","Bunny"], cls: "p1" },
  { name: "Important dates", words: ["July 12th","June 18th","July 26th","October 12th"], cls: "p2" },
  { name: "Half Your Songs", words: ["Dont look","Run","Every","With or"], cls: "p3" },
  { name: "Fav things minus last letter", words: ["Bu","Flowe","Past","Sush"], cls: "p4" }
];

let selections = [];
let solved = [];
let tries = 5;

const grid = document.getElementById("connectionsGrid");
const feedback = document.getElementById("connectionsFeedback");

const allWords = categories.flatMap(c => c.words).sort(() => Math.random() - 0.5);

allWords.forEach(word => {
  const div = document.createElement("div");
  div.className = "connection-tile";
  div.textContent = word;
  div.onclick = () => toggle(div, word);
  grid.appendChild(div);
});

function toggle(tile, word) {
  if (tile.classList.contains("selected")) {
    tile.classList.remove("selected");
    selections = selections.filter(w => w !== word);
  } else if (selections.length < 4) {
    tile.classList.add("selected");
    selections.push(word);
  }
}

function submitConnections() {
  if (selections.length !== 4) return;

  const match = categories.find(c =>
    c.words.every(w => selections.includes(w)) &&
    !solved.includes(c.name)
  );

  if (match) {
    solved.push(match.name);
    const box = document.createElement("div");
    box.className = `solved ${match.cls}`;
    box.innerHTML = `<strong>${match.name}</strong><br>${match.words.join(", ")}`;
    grid.prepend(box);
    document.querySelectorAll(".selected").forEach(t => t.remove());
    selections = [];
    if (solved.length === 4) {
      setTimeout(() => showScreen("screen-photos-2"), 1500);
    }
  } else {
    tries--;
    feedback.textContent = `Wrong! ${tries} tries left`;
    selections = [];
    document.querySelectorAll(".selected").forEach(t => t.classList.remove("selected"));
    if (tries === 0) {
      feedback.textContent = "You bumbolini 🙄 it was:";
      categories.forEach(c => {
        const div = document.createElement("div");
        div.textContent = `${c.name}: ${c.words.join(", ")}`;
        feedback.appendChild(div);
      });
    }
  }
}
