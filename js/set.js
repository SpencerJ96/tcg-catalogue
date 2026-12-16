const setNameHeading = document.getElementById("set-name");


const queryString = window.location.search;
const params = new URLSearchParams(queryString);
const setId = params.get("id");

async function loadSet(){
	const url = `https://api.tcgdex.net/v2/en/sets/${setId}`;
	const response = await fetch (url);
	const setData = await response.json();

	setNameHeading.textContent = setData.name;

	console.log(setData);
}

loadSet();