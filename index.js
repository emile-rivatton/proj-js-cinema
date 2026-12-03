import {recuperer_film} from "./get_film.js";



async function main() {
    console.log( await recuperer_film("Dune Warriors"));
}
const list_film = ["Dune Warriors"]

main();