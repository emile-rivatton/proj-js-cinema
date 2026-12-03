async function recuperer_film(nom) {
    const cleApi = "";
    const url = `https://www.omdbapi.com/?apikey=${cleApi}&s=${nom}`;

    try {
        const reponse = await fetch(url);
        if (!reponse.ok) {
            throw new Error(`Erreur HTTP : ${reponse.status}`);
        }

        const donnees = await reponse.json();
        console.log(donnees);
    } catch (erreur) {
        console.error("Impossible de récupérer le film :", erreur);
    }
}

recuperer_film("transformer");