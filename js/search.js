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
			
			const cardImage = document.createElement("img");
			cardImage.src = card.image + "/low.webp";
			cardImage.alt = card.name;
			cardDiv.appendChild(cardImage); 
			
			const cardName = document.createElement("p");
			cardName.textContent = card.name;
			cardDiv.appendChild(cardName);

			const cardNumber = document.createElement("p");
			cardNumber.textContent = "#" + card.localId;
			cardDiv.appendChild(cardNumber);
			
			resultsDiv.appendChild(cardDiv);

			
		}
});