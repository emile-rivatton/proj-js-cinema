import {cle_api} from'./cle_api.js'

const cleApi = cle_api;

export async function recuperer_film(nom, page, annee) {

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
        console.log(donnees);
        if (donnees.Response === "False") {
            return [];
        }

        return donnees.Search;

    } catch (erreur) {

        return [];
    }
}

