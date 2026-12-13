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

