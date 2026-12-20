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

    const infoBox = document.createElement("div");
    infoBox.className = "bg-white border-4 border-indigo-950 rounded-lg p-3";

    const cardName = document.createElement("p");
    cardName.textContent = data.name;
    cardName.className = "text-xl";

    const cardPrice = document.createElement("p");
    if (data.pricing && data.pricing.cardmarket) {
      cardPrice.textContent = "€" + data.pricing.cardmarket.trend.toFixed(2);
    } else {
      cardPrice.textContent = "Card price is unavailable!";
    }

    infoBox.appendChild(cardName);
    infoBox.appendChild(cardPrice);
    cardTile.appendChild(infoBox);
  }
}

loadFeatured();
