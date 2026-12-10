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
  let image = "https://via.placeholder.com/210x295?text=No+Image";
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


// STEP 5: Random button, meri pasand ke shows ki list se
const shows = ["friends", "breaking bad", "sherlock", "the office", "dark",
               "stranger things", "game of thrones", "money heist", "the boys", "squid game"];

randomBtn.addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * shows.length);
  showInput.value = "";
  getShow(shows[randomIndex]);
});


// STEP 6: Page khulte hi ek show dikhao
getShow("friends");
