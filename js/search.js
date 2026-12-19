const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsDiv = document.getElementById("results");


async function searchCards(){
	const url = `https://api.tcgdex.net/v2/en/cards?name=${searchInput.value}&pagination:itemsPerPage=20`;
	const response = await fetch(url);
	const data = await response.json();
	
	resultsDiv.innerHTML= "";
		for (const card of data){
			const cardLink = document.createElement("a");
			cardLink.href = "card.html?id=" + card.id;
			cardLink.className = "bg-white rounded-lg shadow p-2 text-center";
			
			if (card.image) {
				const cardImage = document.createElement("img");
				cardImage.className = "mx-auto";
				cardImage.src = card.image + "/low.webp";
				cardImage.alt = card.name;
				cardLink.appendChild(cardImage); 
			} else {
				const imageError = document.createElement("p");
				imageError.textContent = "No image available";
				cardLink.appendChild(imageError);
			}
			
			const cardName = document.createElement("p");
			cardName.textContent = card.name;
			cardLink.appendChild(cardName);

			const cardNumber = document.createElement("p");
			cardNumber.textContent = "#" + card.localId;
			cardLink.appendChild(cardNumber);
			
			resultsDiv.appendChild(cardLink);

			
		}		 
}

searchForm.addEventListener("submit", async function (event){
	event.preventDefault();
	searchCards();
	
	
});

const queryString = window.location.search;
const params = new URLSearchParams(queryString);
const searchTerm = params.get("q");

if (searchTerm){
	searchInput.value = searchTerm;
	searchCards();
} else {
	resultsDiv.textContent = "Search for a card to get started!";
};