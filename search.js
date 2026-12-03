import {recuperer_film} from "./get_film.js";

const recherche = document.getElementById("recherche");
const films = document.getElementById("films");

recherche.addEventListener("input",async (event)=>{
  const res = await recuperer_film(event.target.value);
  films.replaceChildren();
  res.forEach(film => {
    const p = document.createElement("p");
    console.log(film)
    p.innerText = film.Title;
    films.appendChild(p)});
})
