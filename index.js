import { rechercher_films, recuperer_film } from "./get_film.js";

const recherche = document.getElementById("recherche");
const films = document.getElementById("films");
const plus = document.getElementById("plus");

let indice = 1;
let rechercheCourante = 0;

async function ajouter_10_film(titre, page, plot, idRecherche) {
    const res = await rechercher_films(titre, page, plot);

    if (idRecherche !== rechercheCourante || !Array.isArray(res) || res.length === 0) {
        return;
    }

    res.forEach((film) => {
        let timerSurvol = null;

        const movie = document.createElement("div");
        movie.classList.add("movie");

        const conteneur = document.createElement("div");
        conteneur.classList.add("conteneur");

        const texte = document.createElement("p");
        texte.textContent = film.Title;

        const image = document.createElement("img");
        image.classList.add("image");
        image.alt = film.Title;
        image.addEventListener("error", () => {
            image.src = "./image/Not_available.jpg";
        });
        image.src = film.Poster && film.Poster !== "N/A"
            ? film.Poster
            : "./image/Not_available.jpg";

        const resumer = document.createElement("p");
        resumer.classList.add("resumer");
        movie.appendChild(resumer);

        conteneur.addEventListener("mouseenter", () => {
            timerSurvol = setTimeout(async () => {
                movie.classList.add("info");
                conteneur.classList.add("info");

                const rect = conteneur.getBoundingClientRect();
                if (window.innerWidth - rect.right < 290) {
                    resumer.style.left = "auto";
                    resumer.style.right = "calc(100% + 12px)";
                } else {
                    resumer.style.right = "auto";
                    resumer.style.left = "calc(100% + 12px)";
                }


                const resu = await recuperer_film(film.Title, "short");
                resumer.textContent = resu?.Plot && resu.Plot !== "N/A"
                    ? resu.Plot
                    : "Résumé indisponible.";


                resumer.style.visibility = "visible";
            }, 1000);
        });

        conteneur.addEventListener("mouseleave", () => {
            clearTimeout(timerSurvol);
            timerSurvol = null;
            movie.classList.remove("info");
            conteneur.classList.remove("info");
            resumer.style.visibility = "hidden";
        });

        conteneur.append(texte, image);
        movie.appendChild(conteneur);
        films.appendChild(movie);
    });
}

recherche.addEventListener("input", async (event) => {
    const terme = event.target.value.trim();
    rechercheCourante += 1;
    const idRecherche = rechercheCourante;

    films.replaceChildren();
    indice = 1;

    if (terme !== "") {
        await ajouter_10_film(terme, 1, "short", idRecherche);
        await ajouter_10_film(terme, 2, "short", idRecherche);
        indice = 3;
    }
});

plus.addEventListener("click", async () => {
    const terme = recherche.value.trim();
    if (terme === "") return;

    const idRecherche = rechercheCourante;
    await ajouter_10_film("superman", indice, "short", idRecherche);
    await ajouter_10_film("harry potter", indice + 1, "short", idRecherche);
    indice += 2;
});