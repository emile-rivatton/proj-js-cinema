import {recuperer_film} from "./get_film.js";

const recherche = document.getElementById("recherche");
const films = document.getElementById("films");

async function ajouter_10_film(titre) {
  const res = await recuperer_film(titre);

  res.forEach(film => {
    const conteneur = document.createElement("div");
    conteneur.classList.add("conteneur");

    const titre = document.createElement("p");
    titre.textContent = film.Title;
    conteneur.appendChild(titre);

    const image = document.createElement("img");
    image.src = film.Poster;
    image.classList.add("image");
    conteneur.appendChild(image)

    films.appendChild(conteneur);

})}

recherche.addEventListener("input",async (event)=>{
  films.replaceChildren();
  ajouter_10_film(event.target.value);
  ajouter_10_film(event.target.value);

})

