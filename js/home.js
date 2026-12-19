const featuredCards = ["base1-2", "base1-4", "base1-15"];
const heroCards = document.getElementById("hero-cards");

async function loadFeatured() {
  heroCards.innerHTML = "";

  for (const cardsId of featuredCards) {
    const url = `https://api.tcgdex.net/v2/en/cards/${cardsId}`;
    const response = await fetch(url);
    const data = await response.json();

    const cardTile = document.createElement("div");
    cardTile.className = "flex flex-col items-center gap-3";

    const cardImage = document.createElement("img");
    cardImage.src = data.image + "/high.webp";
    cardImage.alt = data.name;
    cardImage.className = "w-48";

    console.log(data.name);

    cardTile.appendChild(cardImage);
    heroCards.appendChild(cardTile);
  }
}

loadFeatured();
