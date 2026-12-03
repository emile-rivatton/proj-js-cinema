export async function recuperer_film(nom, page, annee) {
    const cleApi = "4fca4c88";

    const params = new URLSearchParams({
        apikey: cleApi,
        s: nom.trim(),
        page: page,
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

        return donnees.Search;

    } catch (erreur) {

        return [];
    }
}

