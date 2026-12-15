const portfolioValue = document.getElementById("total-value");
const grid = document.getElementById("collection-grid");

 async function loadCollection() {
	const collection = getCollection();

	let total = 0;
	const sets = {};
			//For every card in the collection pull out properties 
	for (const ownedCard of collection){
		const cardId = ownedCard.cardId;
		const cardQuantity = ownedCard.quantity;
		const dateAdded = ownedCard.dateAdded;

		//Fetch the specific card from the API 
		const url = `https://api.tcgdex.net/v2/en/cards/${cardId}`;
		const response = await fetch(url);
		//convert it to JS Object
		const card = await response.json();

		//If it has a pricing and cardmarket, times its trend by the quantity
		if (card.pricing && card.pricing.cardmarket){
			const cardValue = card.pricing.cardmarket.trend * cardQuantity;
			//total the value
			total = cardValue + total;
		}
		//Pull the cards set id, if it doesnt exist already create a JS Object 
		const setId = card.set.id;
			if (!sets[setId]){
				sets[setId] = { name: card.set.name, total: card.set.cardCount.official, cardsOwned: 0};
			}
			//Increase its quantity
		sets[setId].cardsOwned = sets[setId].cardsOwned + 1;

		console.log(card);
	}
	portfolioValue.textContent = "Total value: €" + total.toFixed(2); 
	console.log(sets);
}

loadCollection();