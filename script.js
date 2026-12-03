async function recuperer_film(nom, annee) {
    const cleApi = "4fca4c88";

    const params = new URLSearchParams({
        apikey: cleApi,
        s: nom.trim(),
    });

    if (annee) {
        params.set("y", String(annee).trim());
    }

    const url = `https://www.omdbapi.com/?${params.toString()}`;

    try {
        const reponse = await fetch(url);

        let donnees = await reponse.json();
        if (donnees.Response === "False") {
            return [];
        }

        console.log(donnees.Search);
        return donnees.Search;

    } catch (erreur) {

        return [];
    }
}

recuperer_film("at", "2024");