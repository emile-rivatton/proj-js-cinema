import { recuperer_film } from './get_film.js';

function convertirNoteSur5(rate) {
    if (Number.isNaN(rate)) return 1;
    const safeNote = Math.max(0, Math.min(100, rate));
    const tranche = Math.floor(Math.min(safeNote, 99.999999) / 20);
    return tranche + 1;
}

async function init() {
    const urlParams = new URLSearchParams(window.location.search);
    const titre = urlParams.get("titre");
    if (!titre) return;

    const res = await recuperer_film(titre, "full");
    if (!res) return;

    const conteneur = document.getElementById('conteneur');
    const info = document.getElementById('info');
    const note = document.createElement("img");
    const acteur = document.createElement("p")
    const title = document.createElement("p")
    const genre = document.createElement("p")
    const date = document.createElement("p")

    acteur.textContent ="acteur : " + res.Actors;
    title.textContent =titre
    title.classList.add('title');
    genre.textContent ="genre : " + res.Genre;
    date.textContent ="date de sortie dvd : " + res.DVD;

    console.log(res)


    note.className = "note";
    const resumer = document.createElement("p");

    resumer.textContent = "Plot : " + res.Plot ?? "";

    const image = document.createElement("img");
    image.classList.add("image");
    image.alt = res.Title ?? titre;
    image.addEventListener("error", () => {
        image.src = "./image/Not_available.jpg";
    });
    image.src = res.Poster && res.Poster !== "N/A"
        ? res.Poster
        : "./image/Not_available.jpg";

    const rawScore = res.Ratings?.find(r => r.Value?.endsWith("/100"))?.Value ?? "";
    const rate = rawScore ? Number(rawScore.replace("/100", "").trim()) : NaN;
    const etoiles = convertirNoteSur5(rate);

    note.alt = `Note : ${etoiles} sur 5`;
    note.src = `./image/ratings-${etoiles}.png`;

    conteneur.appendChild(image);
    info.appendChild(title);
    info.appendChild(document.createElement("br"));
    info.appendChild(acteur);
    info.appendChild(document.createElement("br"));
    info.appendChild(genre);
    info.appendChild(document.createElement("br"));
    info.appendChild(date);
    info.appendChild(document.createElement("br"));
    info.appendChild(resumer);
    info.appendChild(document.createElement("br"));
    info.appendChild(note);
}

init();