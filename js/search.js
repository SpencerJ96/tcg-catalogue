const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsDiv = document.getElementById("results");

searchForm.addEventListener("submit", async function (event){
	event.preventDefault();
	
	const url = `https://api.tcgdex.net/v2/en/cards?name=${searchInput.value}&pagination:itemsPerPage=20`;
	const response = await fetch(url);
	const data = await response.json();
	
	resultsDiv.innerHTML= "";
		for (const card of data){
			const cardDiv = document.createElement("div");
			cardDiv.className = "bg-white rounded-lg shadow p-2 text-center";
			
			if (card.image) {
			const cardImage = document.createElement("img");
			cardImage.className = "mx-auto";
			cardImage.src = card.image + "/low.webp";
			cardImage.alt = card.name;
			cardDiv.appendChild(cardImage); 
			} else {
				const imageError = document.createElement("p");
				imageError.textContent = "No image available";
				cardDiv.appendChild(imageError);
			}
			
			const cardName = document.createElement("p");
			cardName.textContent = card.name;
			cardDiv.appendChild(cardName);

			const cardNumber = document.createElement("p");
			cardNumber.textContent = "#" + card.localId;
			cardDiv.appendChild(cardNumber);
			
			resultsDiv.appendChild(cardDiv);

			
		}
});