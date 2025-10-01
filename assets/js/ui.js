// Tilføjer alle Pokémon som valgmuligheder i dropdown-menuen
export function pokemonCard(pokemonList) {
    const dropdown = document.getElementById('pokemonDropdown');
    dropdown.innerHTML = '';

    pokemonList.forEach(pokemon => {
        const option = document.createElement('option');
        option.value = pokemon.name;
        option.textContent = capitalize(pokemon.name);
        dropdown.appendChild(option);
    });
}

// Filtrerer Pokémon baseret på søgeforespørgslen
export function filterPokemon(pokemonList, query) {
    return pokemonList.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase())
    );
}

// Hjælpefunktion til at gøre det første bogstav stort
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// Viser detaljer for den valgte Pokémon
export function displayPokemonDetails(pokemon) {
    const detailsDiv = document.getElementById('pokemonDetails');
    if (!pokemon) {
        detailsDiv.innerHTML = '<p>No Pokémon selected.</p>';
        return;
    }

    detailsDiv.innerHTML = `
        <h2>${capitalize(pokemon.name)}</h2>
        <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
        <p><strong>Height:</strong> ${pokemon.height}</p>
        <p><strong>Weight:</strong> ${pokemon.weight}</p>
        <p><strong>Types:</strong> ${pokemon.types.map(t => capitalize(t.type.name)).join(', ')}</p>
        <p><strong>Abilities:</strong> ${pokemon.abilities.map(a => capitalize(a.ability.name)).join(', ')}</p>
        <p><strong>Base Experience:</strong> ${pokemon.base_experience}</p>
    `;
}