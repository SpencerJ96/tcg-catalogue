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
		//When an set object is created, its stored under its SetID#
		//label each set object with its setID.
		const setId = card.set.id;
			if (!sets[setId]){
				sets[setId] = { name: card.set.name, total: card.set.cardCount.official, cardsOwned: 0};
			}
			//Increase its quantity
		sets[setId].cardsOwned = sets[setId].cardsOwned + 1;

		console.log(card);
	}

	//Display total collection value.
	portfolioValue.textContent = "Total value: €" + total.toFixed(2); 
	console.log(sets);

	
	//Loop through each SET OBJECT one at a time, and get its info (name, total and cards owned)
	//Loop through Set object, passing in the ID
	for (const id in sets) {
		const ownedSet = sets[id];
		const ownedSetname = ownedSet.name;

		const setTile = document.createElement("a");
		setTile.className = "bg-white rounded-lg shadow p-2 text-center";
		
		const setTitle = document.createElement("h2");
		setTitle.textContent = ownedSetname;
		setTile.appendChild(setTitle);
		grid.appendChild(setTile);
	}

}


loadCollection();