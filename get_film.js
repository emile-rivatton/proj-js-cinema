import {cle_api} from'./cle_api.js'

const cleApi = cle_api;
let params
let donnees
export async function rechercher_films(nom, page, annee) {

    params = new URLSearchParams({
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

        donnees = await reponse.json();
        if (donnees.Response === "False") {
            return [];
        }

        return donnees.Search;

    } catch (erreur) {

        return [];
    }
}

export async function recuperer_film(nom, plot) {
    params = new URLSearchParams({
        apikey: cleApi,
        t : nom.trim(),
        plot: plot,
    });
    const url = `https://www.omdbapi.com/?${params.toString()}`;

    try {
        const reponse = await fetch(url);
        donnees = await reponse.json();
        console.log(donnees);
        if (donnees.Response === "False") {
            return null;
        }
        return donnees;
    } catch (erreur) {
        return null;
    }
}
