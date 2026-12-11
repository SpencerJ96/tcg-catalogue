const queryString = window.location.search;
//get the URL Address's query string e.g "?id=xy3-16"

const params = new URLSearchParams(queryString);
//Take the url address query and sort it into name and value pairs e.g id = xy3-16

const cardId = params.get("id");
//get the value of the id using the key id and store it inside a variable

console.log(cardId);

async function loadCard() {
	const url = `https://api.tcgdex.net/v2/en/cards/${cardId}`;
	const response = await fetch(url);
	const card = await response.json();

	console.log(card);
}
loadCard();