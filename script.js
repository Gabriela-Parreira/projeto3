document.getElementById("btn").addEventListener("click", () => {
	const primeiro = document.getElementById("primeiro").value.trim();
	const ultimo = document.getElementById("ultimo").value.trim();
	if (!primeiro || !ultimo) return;
	
	const concatMais = primeiro + " " + ultimo;
	const junto = primeiro + ultimo;
	const user = junto.toLowerCase() + junto.length;
	
	document.getElementById("res").innerHTML =
	   "<strong>Username:</strong> " + user + "<br>" +
	   "<strong>Juntar com +:</strong> " + concatMais + "<br>" +
	   "<strong>.length (sem espaço):</strong> " + junto.length + "<br>" +
	   "<strong>.toUpperCase():</strong> " + concatMais.toUpperCase() + "<br>" + 
	   "<strong>.toLowerCase():</strong> " + concatMais.toLowerCase() + "<br>" +
	   "<strong>.includes(\"a\"):</strong> " + concatMais.toLowerCase().includes("a");
});