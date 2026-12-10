// STEP 1: HTML elements pakdo
const form = document.getElementById("searchForm");
const showInput = document.getElementById("showInput");
const randomBtn = document.getElementById("randomBtn");
const message = document.getElementById("message");
const card = document.getElementById("card");


// STEP 2: API se show mangwao
async function getShow(showName) {
  message.textContent = "Loading...";
  card.innerHTML = "";

  try {
    const url = "https://api.tvmaze.com/singlesearch/shows?q=" + showName.trim();
    const response = await fetch(url);

    // Show na mile to server 404 deta hai, phir seedha catch mein jao
    if (!response.ok) {
      throw new Error("Show not found");
    }

    // JSON text ko JavaScript object banao
    const data = await response.json();

    showCard(data);
    message.textContent = "";
  } catch (error) {
    console.log(error);
    message.textContent = "😕 Show not found. Check the spelling and try again.";
  }
}


// STEP 3: Data se card banao
function showCard(data) {
  // Kuch shows ki image ya rating null hoti hai, us ke liye backup
  let image = "https://placehold.co/210x295?text=No+Image";
  if (data.image) {
    image = data.image.medium;
  }

  let rating = "No rating";
  if (data.rating.average) {
    rating = data.rating.average + " / 10";
  }

  // genres ek array hai, har genre ko <span> bana do
  const genres = data.genres
    .map((genre) => `<span class="genre">${genre}</span>`)
    .join("");

  // summary khaali ho sakti hai
  let summary = "No summary available.";
  if (data.summary) {
    summary = data.summary;
  }

  card.innerHTML = `
    <div class="show-card">
      <img src="${image}" alt="${data.name}" />
      <h2>${data.name}</h2>
      <p class="rating">⭐ ${rating}</p>
      <div>${genres}</div>

      <div class="info">
        <div><b>${data.premiered || "Unknown"}</b><br>Premiered</div>
        <div><b>${data.status}</b><br>Status</div>
        <div><b>${data.language}</b><br>Language</div>
      </div>

      <div class="summary">${summary}</div>
    </div>`;
}


// STEP 4: Form submit hone par search karo
form.addEventListener("submit", function (event) {
  event.preventDefault(); // page reload hone se roko

  const text = showInput.value.trim();
  if (text === "") {
    message.textContent = "Please type a show name first.";
    return;
  }
  getShow(text);
});


// STEP 5: Random button, 60 shows ki list se
const shows = [
  // Drama / Crime
  "breaking bad", "better call saul", "peaky blinders", "narcos", "ozark",
  "money heist", "prison break", "suits", "mr. robot", "true detective",
  "the sopranos", "the wire", "dexter", "mindhunter", "sherlock",
  "succession", "the crown", "squid game", "dark", "you",
  // Fantasy / Sci-fi / Action
  "game of thrones", "house of the dragon", "stranger things", "the witcher", "wednesday",
  "the last of us", "the boys", "loki", "the mandalorian", "westworld",
  "black mirror", "vikings", "lucifer", "the walking dead", "arcane",
  "the umbrella academy", "severance", "invincible", "fallout", "shogun",
  // Comedy
  "friends", "the office", "brooklyn nine-nine", "the big bang theory", "how i met your mother",
  "modern family", "parks and recreation", "rick and morty", "the simpsons", "ted lasso",
  // Anime
  "attack on titan", "death note", "naruto", "one piece", "demon slayer",
  "jujutsu kaisen", "fullmetal alchemist: brotherhood", "one punch man", "dragon ball z", "my hero academia"
];

// Gaddi (deck): shows ki copy. Jo show nikalta hai wo is se hat jata hai.
let deck = [...shows];

randomBtn.addEventListener("click", function () {
  // Gaddi khaali ho gayi to dobara bhar do
  if (deck.length === 0) {
    deck = [...shows];
  }

  const randomIndex = Math.floor(Math.random() * deck.length);
  const show = deck[randomIndex];

  deck.splice(randomIndex, 1); // yeh show gaddi se nikaal do

  showInput.value = "";
  getShow(show);
});


// STEP 6: Page khulte hi ek show dikhao
getShow("friends");
