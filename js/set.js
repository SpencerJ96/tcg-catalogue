const setNameHeading = document.getElementById("set-name");
const setGrid = document.getElementById("set-grid");
const setProgress = document.getElementById("set-progress");


const queryString = window.location.search;
const params = new URLSearchParams(queryString);
const setId = params.get("id");

async function loadSet(){
	const url = `https://api.tcgdex.net/v2/en/sets/${setId}`;
	const response = await fetch (url);
	const setData = await response.json();
	
	let ownedCount = 0;

	for (const card of setData.cards) {
		const cardTile = document.createElement("a");
		cardTile.className = "bg-white rounded-lg shadow p-2 text-center";

		cardTile.href = "card.html?id=" + card.id;

		if (card.image){
			const cardImage = document.createElement("img");
			cardImage.src = card.image + "/low.webp";
			cardImage.alt = card.name;
			cardTile.appendChild(cardImage);
		} else {
			const imageError = document.createElement("p");
			imageError.textContent = "Image unavailable";
			cardTile.appendChild(imageError);
		}
		

		const quantityOwned = getCardQuantity(card.id);
			if (quantityOwned === 0){
				cardTile.classList.add("grayscale", "opacity-40");
			} else {
				ownedCount = ownedCount + 1;
			}
			setProgress.textContent = ownedCount + "/" + setData.cardCount.official + " Collected";

		setGrid.appendChild(cardTile);
	}

	setNameHeading.textContent = setData.name;

	console.log(setData);
}

loadSet();