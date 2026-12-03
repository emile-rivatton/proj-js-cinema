import {recuperer_film} from "./get_film.js";



async function main() {
    console.log( await recuperer_film("te", "2024"));
}
const list_film = ["Dune Warriors"]

main();