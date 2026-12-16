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


		//Pull the cards set id, if it doesnt exist already create a JS Object
		//When an set object is created, its stored under its SetID#
		//label each set object with its setID.
		const setId = card.set.id;
			if (!sets[setId]){
				sets[setId] = { name: card.set.name,
					 			cardSetTotal: card.set.cardCount.official,
					  			cardsOwned: 0,
					  			setValue: 0};
							}

			//Increase its quantity
		sets[setId].cardsOwned = sets[setId].cardsOwned + 1;

		//If it has a pricing and cardmarket, times its trend by the quantity
		if (card.pricing && card.pricing.cardmarket){
			const cardValue = card.pricing.cardmarket.trend * cardQuantity;
			//total the value
			total = cardValue + total;
			
			sets[setId].setValue = sets[setId].setValue + cardValue;
		}

		console.log(card);
	}

	//Display total collection value.
	portfolioValue.textContent = "Total value: €" + total.toFixed(2); 
	console.log(sets);

	
	//Loop through our Sets object
	//ID Represents the label for each object inside set
	//The loop puts whichever current set's label the loop is iterating through into id. (e.g base1 into ID)
	//Assign ownedSet's value to whatever current set we're looking at by calling set and passing in [id]
	for (const id in sets) {
		const ownedSet = sets[id];
		const ownedSetname = ownedSet.name;

		const setTile = document.createElement("a");
		setTile.className = "bg-white rounded-lg shadow p-2 text-center";
		setTile.href = `set.html?id=${id}`;
		
		const setTitle = document.createElement("h2");
		setTitle.textContent = ownedSetname;
		setTile.appendChild(setTitle);

		const setCount = document.createElement("p");
		setCount.textContent = ownedSet.cardsOwned + "/" + ownedSet.cardSetTotal;
		setTile.appendChild(setCount);

		const setWorth = document.createElement("p");
		setWorth.textContent = "€" + ownedSet.setValue.toFixed(2);
		setTile.appendChild(setWorth);
		


		const barTracker = document.createElement("div");
		barTracker.className = "bg-gray-300 rounded-full h-2 mt-2";
		setTile.appendChild(barTracker);
		const percent = ownedSet.cardsOwned / ownedSet.cardSetTotal * 100; 
		const barFill = document.createElement("div");
		barFill.className = "bg-blue-500 rounded-full h-2";
		barFill.style.width = percent + "%";
		barTracker.appendChild(barFill);
		
		grid.appendChild(setTile);
	}

}


loadCollection();