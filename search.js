import {recuperer_film} from "./get_film.js";

const recherche = document.getElementById("recherche");

recherche.addEventListener("input",async (event)=>{
    console.log(event);
    console.log("salut");
  const res = await recuperer_film(event.target.value);
  console.log(res);
})
