const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsDiv = document.getElementById("results");

searchForm.addEventListener("submit", async function (event){
	event.preventDefault();
	
	const url = `https://api.tcgdex.net/v2/en/cards?name=${searchInput.value}&pagination:itemsPerPage=20`;
	const response = await fetch(url);
	const data = await response.json();
	console.log(data);
});