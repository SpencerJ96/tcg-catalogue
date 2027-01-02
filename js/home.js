const featuredCards = [
  "base1-2",
  "base1-4",
  "base1-15",
  "base1-58",
  "base1-10",
  "base1-16",
  "neo1-9",
  "neo4-107",
  "ex13-100",
  "sm12-1",
  "swsh7-215",
  "sv03.5-199",
];
const heroCards = document.getElementById("hero-cards");

const hero = document.getElementById("hero");

function makeStars() {
  for (let i = 0; i < 60; i++) {
    const star = document.createElement("div");
    star.className = "star";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.animationDelay = Math.random() * 2 + "s";
    hero.appendChild(star);
  }
}

function getPriceChange(cardMarket) {
  const avg7 = cardMarket.avg7;
  const avg30 = cardMarket.avg30;

  const change = ((avg7 - avg30) / avg30) * 100;
  return change;
}

function buildPriceChange(cardMarket) {
  const change = getPriceChange(cardMarket);
  const priceChange = document.createElement("p");
  const arrow = document.createElement("span");
  arrow.className = "inline-block animate-bounce";
  if (change >= 0) {
    arrow.textContent = "▲";
    priceChange.append(arrow, change.toFixed(0) + "%");
    priceChange.className = "text-green-600";
  } else {
    arrow.textContent = "▼";
    priceChange.append(arrow, Math.abs(change).toFixed(0) + "%");
    priceChange.className = "text-red-600";
  }
  return priceChange;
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

function pickRandom(list, amount) {
  //Copy list of cards passed in
  const pool = list.slice();
  //create empty array
  const picked = [];
  //create a loop that continues until the amount passed is in reached (3)
  for (let i = 0; i < amount; i++) {
    //Random no between 0/1 and multiply by list length and round down
    const position = Math.floor(Math.random() * pool.length);
    //Push the card Id at that random position into the picked array
    picked.push(pool[position]);
    //remove it from the pool so it cant be picked again.
    pool.splice(position, 1);
  }
  //return the array of CardId's
  return picked;
}

async function fetchCard(cardId) {
  const url = `https://api.tcgdex.net/v2/en/cards/${cardId}`;
  const response = await fetch(url);
  const data = await response.json();

  return data;
}

function loadGlance() {
  const collection = getCollection();
  let totalCards = 0;

  const setIdList = [];
  for (const item of collection) {
    totalCards = totalCards + item.quantity;
    const setId = item.cardId.split("-")[0];
    if (!setIdList.includes(setId)) {
      setIdList.push(setId);
    }
  }
  document.getElementById("glance-cards").textContent = totalCards + " cards";
  document.getElementById("glance-sets").textContent =
    setIdList.length + " sets";
}

async function loadGlanceValue() {
  const collection = getCollection();
  const requests = [];
  for (const item of collection) {
    requests.push(fetchCard(item.cardId));
  }
  const cards = await Promise.all(requests);
  let total = 0;
  for (const item of cards) {
    if (item.pricing && item.pricing.cardmarket) {
      total = total + item.pricing.cardmarket.trend * getCardQuantity(item.id);
    }
  }
  const glanceValue = document.getElementById("glance-value");
  glanceValue.textContent = "€" + total.toFixed(2);
}

function buildTile(data) {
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
    "bg-indigo-200 border-4 border-indigo-950 rounded-lg p-3 w-48 text-center ring-4 ring-indigo-400";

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
  factLine.className = "text-sm text-gray-500 transition-opacity duration-500";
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

async function loadFeatured() {
  heroCards.innerHTML = "";

  //get collection
  const collection = getCollection();
  //build empty array
  const ownedIds = [];

  //loop through all cards in the collection and push their id to the empty array
  for (const cards of collection) {
    ownedIds.push(cards.cardId); //go into objection in collection and pull out the.cardId property to read later
  }

  let heroIds;
  //If array length is equal or greater than 3
  if (ownedIds.length >= 3) {
    //Run random function passing in owned carry array and amount wanted back
    heroIds = pickRandom(ownedIds, 3);
  } else {
    //If fewer than 3 saved cards in collection pick from featuredCards list
    heroIds = pickRandom(featuredCards, 3);
  }

  //All cards now load at the same time
  const requests = [];
  //go through heroId
  for (const cardId of heroIds) {
    //call Fetch card passing in cardId, store all 3 fetches inside request
    requests.push(fetchCard(cardId));
  } //wait till all are done and store them inside cards once complete
  const cards = await Promise.all(requests);

  //Data represents each item inside cards (the 3 fetched cards)
  for (const data of cards) {
    buildTile(data);
  }
}

function buildMoverRow(card) {
  const moversList = document.getElementById("movers-list");
  const moversRow = document.createElement("div");
  const priceChange = buildPriceChange(card.pricing.cardmarket);
  moversRow.className = "flex items-center gap-3";
  const image = document.createElement("img");
  image.className = "w-12";
  image.src = card.image + "/low.webp";

  const rowName = document.createElement("p");
  rowName.textContent = card.name;

  const cardPrice = document.createElement("p");
  cardPrice.textContent = "€" + card.pricing.cardmarket.trend.toFixed(2);
  cardPrice.className = "ml-auto";

  moversRow.append(image, rowName, cardPrice, priceChange);
  moversList.appendChild(moversRow);
}

async function loadMovers() {
  const collection = getCollection();
  let moversId = [];
  const requests = [];

  for (const item of collection) {
    moversId.push(item.cardId);
  }
  if (moversId.length === 0) {
    moversId = featuredCards;
  }
  for (const cardId of moversId) {
    requests.push(fetchCard(cardId));
  }
  const cards = await Promise.all(requests);
  const pricedCards = cards.filter(
    (card) => card.pricing && card.pricing.cardmarket,
  );
  pricedCards.sort(
    (a, b) =>
      Math.abs(getPriceChange(b.pricing.cardmarket)) -
      Math.abs(getPriceChange(a.pricing.cardmarket)),
  );
  const topMovers = pricedCards.slice(0, 5);

  for (const items of topMovers) {
    buildMoverRow(items);
  }
}

makeStars();
loadFeatured();
loadGlance();
loadGlanceValue();
loadMovers();
