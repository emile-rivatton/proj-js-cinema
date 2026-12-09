import { rechercher_films, recuperer_film } from "./get_film.js";

const recherche = document.getElementById("recherche");
const films = document.getElementById("films");
const plus = document.getElementById("plus");

let indice = 1;
let rechercheCourante = 0;
let timerSaisie = null;

async function ajouter_10_film(titre, page, idRecherche, annee = "") {
  const res = await rechercher_films(titre, page, annee);

  if (idRecherche !== rechercheCourante || !Array.isArray(res) || res.length === 0) {
    return;
  }

  res.forEach((film) => {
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

async function lancerRecherche(terme) {
  rechercheCourante += 1;
  const idRecherche = rechercheCourante;

  films.replaceChildren();
  indice = 1;

  if (terme !== "") {
    await ajouter_10_film(terme, 1, idRecherche);
    await ajouter_10_film(terme, 2, idRecherche);
    indice = 3;
  }
}

recherche?.addEventListener("input", (event) => {
  const terme = event.target.value.trim();
  clearTimeout(timerSaisie);

  timerSaisie = setTimeout(() => {
    lancerRecherche(terme);
  }, 300);
});

plus?.addEventListener("click", async () => {
  const terme = recherche?.value.trim() ?? "";
  if (terme === "" || plus.disabled) return;

  const idRecherche = rechercheCourante;
  plus.disabled = true;

  try {
    await ajouter_10_film(terme, indice, idRecherche);
    await ajouter_10_film(terme, indice + 1, idRecherche);
    indice += 2;
  } finally {
    plus.disabled = false;
  }
});