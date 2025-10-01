const APIURL = 'https://pokeapi.co/api/v2/pokemon/?limit=1025';
const chosenPokemon = 'https://pokeapi.co/api/v2/pokemon/';

// Henter alle Pokémon fra API'et
export async function getAllPokemon() {
    try {
        const response = await fetch(APIURL);
        if (!response.ok) {
            throw new Error('Network response was not ok: ' + response.statusText);
        }
        const data = await response.json();
        return data.results;
    } catch (error) {
        console.error('Error fetching all Pokémon:', error);
        throw error;
    }
}

// Henter detaljer for en specifik Pokémon baseret på dens navn
export async function getPokemonDetails(name) {
    try {
        // Finder URL øverst på siden og tilføjer navnet på den valgte Pokémon
        const responseName = await fetch(`${chosenPokemon}${name}`);
        if (!responseName.ok) {
            throw new Error('Network response was not ok: ' + responseName.statusText);
        }
        const data = await responseName.json();
        return data;
    } catch (error) {
        console.error('Error fetching Pokémon details:', error);
        throw error;
    }
} 