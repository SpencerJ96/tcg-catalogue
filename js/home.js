const featuredCards = ["base1-2", "base1-4", "base1-15"];
const heroCards = document.getElementById("hero-cards");

function getPriceChange(cardMarket) {
  const avg7 = cardMarket.avg7;
  const avg30 = cardMarket.avg30;

  const change = ((avg7 - avg30) / avg30) * 100;
  return change;
}

function getCardFacts(card) {
  const owned = getCardQuantity(card.id);
  let ownedFact;
  if (owned > 0) {
    ownedFact = "You own: " + owned;
  } else {
    ownedFact = "Not in your collection";
  }

  return [card.rarity, card.set.name, "Art by " + card.illustrator, ownedFact];
}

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
    infoBox.className =
      "bg-white border-4 border-indigo-950 rounded-lg p-3 w-48 text-center";

    const cardName = document.createElement("p");
    cardName.textContent = data.name;
    cardName.className = "text-xl";

    const cardPrice = document.createElement("p");

    infoBox.appendChild(cardName);
    infoBox.appendChild(cardPrice);

    if (data.pricing && data.pricing.cardmarket) {
      cardPrice.textContent = "€" + data.pricing.cardmarket.trend.toFixed(2);
      const change = getPriceChange(data.pricing.cardmarket);
      const priceChange = document.createElement("p");

      const arrow = document.createElement("span");
      arrow.className = "inline-block animate-bounce";

      if (change >= 0) {
        arrow.textContent = "▲";
        priceChange.append(arrow, " " + change.toFixed(0) + "%");
        priceChange.className = "text-green-600";
      } else {
        arrow.textContent = "▼";
        priceChange.append(arrow, " " + Math.abs(change).toFixed(0) + "%");
        priceChange.className = "text-red-600";
      }

      infoBox.appendChild(priceChange);
    } else {
      cardPrice.textContent = "Card price is unavailable!";
    }

    const factLine = document.createElement("p");
    factLine.className =
      "text-sm text-gray-500 transition-opacity duration-500";
    const facts = getCardFacts(data);
    factLine.textContent = facts[0];

    let factNumber = 0;
    setInterval(function () {
      factLine.classList.add("opacity-0");

      setTimeout(function () {
        factNumber = factNumber + 1;
        if (factNumber === facts.length) {
          factNumber = 0;
        }
        factLine.textContent = facts[factNumber];
        factLine.classList.remove("opacity-0");
      }, 500);
    }, 3000);

    infoBox.appendChild(factLine);

    cardTile.appendChild(infoBox);
  }
}

loadFeatured();
