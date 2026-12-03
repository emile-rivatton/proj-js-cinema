
async function recuperer_film(nom) {
    const film = await  fetch(" https://www.omdbapi.com/?apikey==transformers")
    console.log(film)
}


recuperer_film("tra")