import { rechercher_films, recuperer_film } from "./get_film.js";

const films = document.getElementById("films");
const plus = document.getElementById("plus");

const TERME_DEFAUT = ["superman", "batman", "spiderman", "marion", "dune", "inside out", "deadpool", "gladiator", "alien", "furiosa", "wicked", "moana", "beetlejuice", "joker", "venom", "mufasa", "substance", "nosferatu", "challengers", "civil war"];let indexDefaut = 0;
let modeDefaut = true;
let termeActuel = TERME_DEFAUT[0];
let indice = 1;
let rechercheCourante = 0;

function afficher_films(listeFilms, idRecherche) {
    listeFilms.forEach((film) => {
        let timerSurvol = null;
        let estSurvole = false;
        let jetonSurvol = 0;

        const movie = document.createElement("div");
        movie.classList.add("movie");

        const conteneur = document.createElement("div");
        conteneur.classList.add("conteneur");

        const texte = document.createElement("p");
        texte.textContent = film.Title;

        const image = document.createElement("img");
        image.classList.add("image");
        image.alt = film.Title;
        image.addEventListener(
            "error",
            () => {
                image.src = "./image/Not_available.jpg";
            },
            { once: true }
        );
        image.src =
            film.Poster && film.Poster !== "N/A"
                ? film.Poster
                : "./image/Not_available.jpg";

        const resumer = document.createElement("p");
        resumer.classList.add("resumer");
        movie.appendChild(resumer);

        conteneur.addEventListener("mouseenter", () => {
            estSurvole = true;
            const jetonLocal = ++jetonSurvol;

            timerSurvol = setTimeout(async () => {
                if (!estSurvole || jetonLocal !== jetonSurvol || idRecherche !== rechercheCourante) {
                    return;
                }

                const rect = conteneur.getBoundingClientRect();
                if (window.innerWidth - rect.right < 290) {
                    resumer.style.left = "auto";
                    resumer.style.right = "calc(100% + 12px)";
                } else {
                    resumer.style.right = "auto";
                    resumer.style.left = "calc(100% + 12px)";
                }

                const resu = await recuperer_film(film.Title, "short");

                if (!estSurvole || jetonLocal !== jetonSurvol || idRecherche !== rechercheCourante) {
                    return;
                }

                resumer.textContent =
                    resu?.Plot && resu.Plot !== "N/A"
                        ? resu.Plot
                        : "Résumé indisponible.";

                movie.classList.add("info");
                conteneur.classList.add("info");
                resumer.style.visibility = "visible";
            }, 1000);
        });

        conteneur.addEventListener("mouseleave", () => {
            estSurvole = false;
            jetonSurvol += 1;
            clearTimeout(timerSurvol);
            timerSurvol = null;
            movie.classList.remove("info");
            conteneur.classList.remove("info");
            resumer.style.visibility = "hidden";
        });

        conteneur.addEventListener("click", () => {
            const params = new URLSearchParams({ titre: film.Title });
            window.location.href = `./movie.html?${params.toString()}`;
        });

        conteneur.append(texte, image);
        movie.appendChild(conteneur);
        films.appendChild(movie);
    });
}

async function charger_une_page(idRecherche, annee = "2024") {
    while (termeActuel !== "") {
        const res = await rechercher_films(termeActuel, indice, annee);

        if (idRecherche !== rechercheCourante) return false;

        if (Array.isArray(res) && res.length > 0) {
            afficher_films(res, idRecherche);
            indice += 1;
            return true;
        }

        if (modeDefaut && indexDefaut + 1 < TERME_DEFAUT.length) {
            indexDefaut += 1;
            termeActuel = TERME_DEFAUT[indexDefaut];
            indice = 1;
        } else {
            if (plus) plus.disabled = true;
            return false;
        }
    }
    return false;
}

async function mettre_films(terme = "") {
    rechercheCourante += 1;
    const idRecherche = rechercheCourante;

    films.replaceChildren();
    indice = 1;
    if (plus) plus.disabled = false;

    const nettoyage = terme.trim();
    if (nettoyage === "") {
        modeDefaut = true;
        indexDefaut = 0;
        termeActuel = TERME_DEFAUT[0];
    } else {
        modeDefaut = false;
        termeActuel = nettoyage;
    }

    await charger_une_page(idRecherche);
    await charger_une_page(idRecherche);
}

plus?.addEventListener("click", async () => {
    if (plus.disabled) return;

    const idRecherche = rechercheCourante;
    plus.disabled = true;

    try {
        const ok1 = await charger_une_page(idRecherche);
        const ok2 = ok1 ? await charger_une_page(idRecherche) : false;

        if (ok1 && ok2) {
            plus.disabled = false;
        }
    } catch {
        plus.disabled = false;
    }
});

mettre_films();