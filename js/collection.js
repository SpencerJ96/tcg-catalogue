function getCollection(){
	const saved = localStorage.getItem("collection");

	if (!saved){
		return[];
	} else {
		return JSON.parse(saved);
	}
}

function saveCollection(collection){
	localStorage.setItem("collection", JSON.stringify(collection));
}

function addCard(cardId){
	const collection = getCollection();

	const existingCard = collection.find(function (item) {
		return item.cardId === cardId;
	});
			
	if (existingCard) {
		existingCard.quantity = existingCard.quantity + 1;
	} else {
		collection.push({ cardId: cardId, quantity: 1, dateAdded: new Date().toISOString()});
	}

	saveCollection(collection);
	
}

function removeCard(cardId){
	const collection = getCollection();
	
	const card = collection.find(function (item) {
		return item.cardId === cardId;
	});

	if (card){
		card.quantity = card.quantity - 1;
	}

	const remaining = collection.filter(function (item) {
		return item.quantity > 0;
	});

	saveCollection(remaining);
}

function getCardQuantity (cardId) {
	const collection = getCollection();

	const existingCard = collection.find(function (item) {
		return item.cardId === cardId;
	});

	if (existingCard){
		return existingCard.quantity;
	} else{
		return 0;
	}
}