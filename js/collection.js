function getCollection(){
	const saved = localStorage.getItem("collection");

	if (!saved){
		return[];
	} else {
		return JSON.parse(saved);
	}
}