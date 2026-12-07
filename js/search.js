const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const resultsDiv = document.getElementById("results")

searchForm.addEventListener("submit", function (event){

	event.preventDefault();
	console.log(searchInput.value)
});