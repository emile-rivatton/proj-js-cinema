async function recuperer_film(nom, annee) {
    const cleApi = "4fca4c88";


    const params = {
        apikey: cleApi,
        t: nom,
    };

    if (annee) {
        params.y = String(annee).trim();
    }


    const url = `https://www.omdbapi.com/?${params.toString()}`;

    let donnees = []
    try {
        const reponse = await fetch(url);
        if (!reponse.ok) {
            const params = {
                apikey: cleApi,
                s: nom,
            };

            if (annee) {
                params.y = String(annee).trim();
            }
            for (let i = 0; i < 10; i++) {
                const url = `https://www.omdbapi.com/?${params.toString()}`;
                const reponse = await fetch(url);
                donnees.push(reponse.json())
            }
        }else{
            donnees = await reponse.json();
        }


        console.log(donnees);
        if (donnees.Response === "False") {
            console.warn("OMDb :", donnees.Error);
            return [];
        }

        console.log(donnees.Search);
        return donnees.Search;

    } catch (erreur) {
        console.error("Impossible de récupérer le film :", erreur);
        return [];
    }

}

recuperer_film("at", "2024");