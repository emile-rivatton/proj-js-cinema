import {recuperer_film} from './get_film.js'
let res

async function init() {
    const urlParams = new URLSearchParams(window.location.search);

    res = await recuperer_film(urlParams.get("titre"), "full");

    const conteneur = document.getElementById('conteneur');
    const info = document.getElementById('info');
    const resumer = document.createElement("p")
    resumer.textContent = res.Plot;

    const image = document.createElement("img");
    image.classList.add("image");
    image.alt = res.Title;
    image.addEventListener("error", () => {
        image.src = "./image/Not_available.jpg";
    });
    image.src = res.Poster && res.Poster !== "N/A"
        ? res.Poster
        : "./image/Not_available.jpg";

    conteneur.appendChild(image);
    info.appendChild(resumer);
}



init()