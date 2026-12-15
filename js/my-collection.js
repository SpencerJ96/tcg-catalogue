const portfolioValue = document.getElementById("total-value");
const grid = document.getElementById("collection-grid");

 async function loadCollection() {
	const collection = getCollection();

	let total = 0;

	for (const ownedCard of collection){
		const cardId = ownedCard.cardId;
		const cardQuantity = ownedCard.quantity;
		const dateAdded = ownedCard.dateAdded;

		const url = `https://api.tcgdex.net/v2/en/cards/${cardId}`;
		const response = await fetch(url);
		const card = await response.json();


		if (card.pricing && card.pricing.cardmarket){
			const cardValue = card.pricing.cardmarket.trend * cardQuantity;
			total = cardValue + total;
		}

		

		console.log(card);
	}
	portfolioValue.textContent = "Total value: £" + total.toFixed(2);
}

loadCollection();