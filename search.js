import {recuperer_film} from "./get_film.js";

const recherche = document.getElementById("recherche");
const films = document.getElementById("films");

async function ajouter_10_film(titre,page) {
  const res = await recuperer_film(titre, page);

  res.forEach(film => {
    const conteneur = document.createElement("div");
    conteneur.classList.add("conteneur");

    const texte = document.createElement("p");
    texte.textContent = film.Title;
    conteneur.appendChild(texte);

    const image = document.createElement("img");
    image.classList.add("image");
    conteneur.appendChild(image)
    image.addEventListener("error", () => {
      image.src = "./image/Not_available.jpg";
    });

    if (!(film.Poster ==="N/A")) {
      image.src = film.Poster;
    }else{image.src = "./image/Not_available.jpg";}

    films.appendChild(conteneur);

})}

recherche.addEventListener("input",async (event)=>{
  films.replaceChildren();
  ajouter_10_film(event.target.value,1);
  ajouter_10_film(event.target.value,2);

})

