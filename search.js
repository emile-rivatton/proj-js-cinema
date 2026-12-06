import {rechercher_films, recuperer_film} from "./get_film.js";

const recherche = document.getElementById("recherche");
const films = document.getElementById("films");
const plus = document.getElementById("plus");
let indice = 0
let tmpsurvol = null;

async function ajouter_10_film(titre,page, plot) {
  const res = await rechercher_films(titre, page, plot);

  res.forEach(film => {
    const conteneur = document.createElement("div");
    conteneur.classList.add("conteneur");
    const resumer = document.createElement("p");

    conteneur.addEventListener("mouseenter", () => {
      tmpsurvol = setTimeout(async () => {
        conteneur.classList.add("info");
        let resu = await recuperer_film(titre, "short");
        resumer.textContent = resu.Plot
        console.log(resumer.textContent)
        conteneur.appendChild(resumer);

        resumer.style.visibility = "visible";
        }, 1000);
    });

    conteneur.addEventListener("mouseleave", () => {
      clearTimeout(tmpsurvol);
      tmpsurvol = null;
      conteneur.classList.remove("info");
      resumer.style.visibility = "hidden";

    });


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
  if (event.target.value.trim() !== "") {
    await ajouter_10_film(event.target.value, 1, "short");
    await ajouter_10_film(event.target.value, 2, "short");
    indice = 3
  }
})

plus.addEventListener("click",async (event)=>{
  await ajouter_10_film(recherche.value,indice, "short");
  await ajouter_10_film(recherche.value,indice+1, "short");
  indice += 2

})

