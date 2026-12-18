const setNameHeading = document.getElementById("set-name");
const setGrid = document.getElementById("set-grid");
const setProgress = document.getElementById("set-progress");
const masteredBadge = document.getElementById("mastered-badge");


const queryString = window.location.search;
const params = new URLSearchParams(queryString);
const setId = params.get("id");

async function loadSet(){
	const url = `https://api.tcgdex.net/v2/en/sets/${setId}`;
	const response = await fetch (url);
	const setData = await response.json();
	
	let ownedCount = 0;

	function updateProgress(){
		setProgress.textContent = ownedCount + "/" + setData.cardCount.official + " Collected";
		 if (ownedCount === setData.cards.length){
			masteredBadge.classList.remove("hidden");
		 } else {
			masteredBadge.classList.add("hidden");
		 }
	};

	for (const card of setData.cards) {
		const cardTile = document.createElement("div");
		const cardLink = document.createElement("a");
		cardTile.className = "bg-white rounded-lg shadow p-2 text-center";

		cardLink.href = "card.html?id=" + card.id;

		if (card.image){
			const cardImage = document.createElement("img");
			cardImage.src = card.image + "/low.webp";
			cardImage.alt = card.name;
			cardLink.appendChild(cardImage);
		} else {
			const imageError = document.createElement("p");
			imageError.textContent = "Image unavailable";
			cardLink.appendChild(imageError);
		}
		cardTile.appendChild(cardLink);
		

		const quantityOwned = getCardQuantity(card.id);
			if (quantityOwned === 0){
				cardLink.classList.add("grayscale", "opacity-40");
			} else {
				ownedCount = ownedCount + 1;
			}

		const addButton = document.createElement("button");
		addButton.textContent = "Add To Your Collection?";
		cardTile.appendChild(addButton);
		const quantityText = document.createElement("p");
		quantityText.textContent = "Owned: " + quantityOwned;
		
		addButton.addEventListener("click", function(){
			addCard(card.id);
			if (getCardQuantity(card.id) === 1) {
				ownedCount = ownedCount + 1;
				updateProgress();
			}
			quantityText.textContent = "Owned: " + getCardQuantity(card.id);
			cardLink.classList.remove("grayscale", "opacity-40");
		});

		const removeButton = document.createElement("button");
		removeButton.textContent = "Remove Card From Collection";
		cardTile.appendChild(removeButton);

		removeButton.addEventListener("click", function(){
			
			if (getCardQuantity(card.id) === 0){
				return;
			}
			
			removeCard(card.id);
			quantityText.textContent = "Owned: " + getCardQuantity(card.id);

			if (getCardQuantity(card.id) === 0){
				ownedCount = ownedCount - 1;
				updateProgress();
				cardLink.classList.add("grayscale", "opacity-40");
			}
		});
		
		cardTile.appendChild(quantityText);


		setGrid.appendChild(cardTile);
	}

	updateProgress();

	setNameHeading.textContent = setData.name;

	console.log(setData);
}

loadSet();