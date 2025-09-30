import { getAllPokemon, getPokemonDetails } from "./api.js";
import { pokemonCard, filterPokemon, displayPokemonDetails } from "./ui.js";

// Global variabel til at gemme alle Pokémon
let allPokemon = [];

// Initialiserer appen
async function init() {
    allPokemon = await getAllPokemon();
    pokemonCard(allPokemon);

    const searchInput = document.getElementById('search');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        const filtered = filterPokemon(allPokemon, query);
        pokemonCard(filtered);
    });

    const dropdown = document.getElementById('pokemonDropdown');
    dropdown.addEventListener('change', async (e) => {
        const selectedPokemon = e.target.value;
        if (selectedPokemon) {
            const details = await getPokemonDetails(selectedPokemon);
            displayPokemonDetails(details);
        } else {
            displayPokemonDetails(null);
        }
    });
}

init();

const searchInput = document.getElementById("search");
const dropdown = document.getElementById("pokemonDropdown");

// Skjul dropdown fra start
dropdown.style.display = "none";

// Når man klikker eller fokuserer i søgefeltet → vis dropdown
searchInput.addEventListener("focus", () => {
    dropdown.style.display = "block";
});

// Hvis man klikker udenfor search + dropdown → luk dropdown
document.addEventListener("click", (e) => {
    if (!searchInput.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.style.display = "none";
    }
});