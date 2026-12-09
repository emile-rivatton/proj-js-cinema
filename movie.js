import { recuperer_film } from "./get_film.js";

function convertirNoteSur5(rate) {
    if (Number.isNaN(rate)) return 1;
    const safeNote = Math.max(0, Math.min(100, rate));
    const tranche = Math.floor(Math.min(safeNote, 99.999999) / 20);
    return tranche + 1;
}

function formaterChamp(valeur, fallback = "Non attribué") {
    return valeur && valeur !== "N/A" ? valeur : fallback;
}

async function init() {
    const urlParams = new URLSearchParams(window.location.search);
    const titre = urlParams.get("titre")?.trim();
    if (!titre) return;

    const res = await recuperer_film(titre, "full");
    if (!res) return;

    const conteneur = document.getElementById("conteneur");
    const info = document.getElementById("info");
    if (!conteneur || !info) return;

    const title = document.createElement("p");
    title.classList.add("title");
    title.textContent = res.Title ?? titre;

    const acteur = document.createElement("p");
    acteur.textContent = "Acteurs : " + formaterChamp(res.Actors);

    const genre = document.createElement("p");
    genre.textContent = "Genre : " + formaterChamp(res.Genre);

    const date = document.createElement("p");
    date.textContent = "Date de sortie DVD : " + formaterChamp(res.DVD);

    const date_sortie = document.createElement("p");
    date_sortie.textContent = "Date de sortie : " + formaterChamp(res.Released);

    const resumer = document.createElement("p");
    resumer.textContent = "Plot : " + formaterChamp(res.Plot, "Résumé indisponible.");

    const image = document.createElement("img");
    image.classList.add("image");
    image.alt = res.Title ?? titre;
    image.addEventListener(
        "error",
        () => {
            image.src = "./image/Not_available.jpg";
        },
        { once: true }
    );
    image.src =
        res.Poster && res.Poster !== "N/A"
            ? res.Poster
            : "./image/Not_available.jpg";

    const rawScore = res.Ratings?.find((r) => r.Value?.endsWith("/100"))?.Value ?? "";
    const rate = rawScore ? Number(rawScore.replace("/100", "").trim()) : NaN;
    const etoiles = convertirNoteSur5(rate);

    const note = document.createElement("img");
    note.className = "note";
    note.alt = `Note : ${etoiles} sur 5`;
    note.addEventListener(
        "error",
        () => {
            note.style.display = "none";
        },
        { once: true }
    );
    note.src = `./image/ratings-${etoiles}.png`;

    conteneur.replaceChildren(image);

    info.replaceChildren();
    [title, acteur, genre, date, date_sortie, resumer, note].forEach((el) => {
        info.appendChild(el);
        info.appendChild(document.createElement("br"));
    });
}

init();