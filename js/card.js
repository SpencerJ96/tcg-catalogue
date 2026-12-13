const detailsDiv = document.getElementById("card-details");


const queryString = window.location.search;
//get the URL Address's query string e.g "?id=xy3-16"

const params = new URLSearchParams(queryString);
//Take the url address query and sort it into name and value pairs e.g id = xy3-16

const cardId = params.get("id");
//get the value of the id using the key id and store it inside a variable

console.log(cardId);

async function loadCard() {
	const url = `https://api.tcgdex.net/v2/en/cards/${cardId}`;
	const response = await fetch(url);
	
	//Returns entire card object with properties inside
	const card = await response.json();

	//Create image element and populate. If object has image populate. If not, display error text.
	if (card.image) {
		const cardImage = document.createElement("img");
		cardImage.src = card.image + "/high.webp";
		cardImage.alt = card.name;
		detailsDiv.appendChild(cardImage);
	} else {
		const imageError = document.createElement("p");
		imageError.textContent = "No image available";
		detailsDiv.appendChild(imageError);
	}

	const cardName = document.createElement("h2");
	cardName.textContent = card.name;
	detailsDiv.appendChild(cardName);

	const cardSetName = document.createElement("p");
	cardSetName.textContent = card.set.name;
	
	const cardNumber = document.createElement("p");
	cardNumber.textContent = card.localId + "/" + card.set.cardCount.official;

	const cardRarity = document.createElement("p");
	cardRarity.textContent = card.rarity;

	detailsDiv.append(cardSetName, cardNumber, cardRarity);

	if (card.pricing && card.pricing.cardmarket) {
		
		const cardPrice = card.pricing.cardmarket.trend; 
		const cardPriceElement = document.createElement("p");
		cardPriceElement.textContent = "€" + cardPrice.toFixed(2);
		detailsDiv.appendChild(cardPriceElement);
	} else {
		const priceError = document.createElement("p");
		priceError.textContent = "Price Unavailable";
		detailsDiv.appendChild(priceError);
	}

	const addButton = document.createElement("button");
	addButton.textContent = "Add to collection";
	detailsDiv.appendChild(addButton);

	const ownedText = document.createElement("p");
	ownedText.textContent = "You own: " + getCardQuantity(card.id);
	detailsDiv.appendChild(ownedText);

	addButton.addEventListener("click", function(){
		addCard(card.id);
		ownedText.textContent = "You own: " + getCardQuantity(card.id);
	});

	console.log(card);
}
loadCard();