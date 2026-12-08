export class NotFoundError extends Error {}

const API_URL = import.meta.env.VITE_API_URL;
const SPRITES_URL =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon";

export async function fetchPokemonList() {
  const response = await fetch(`${API_URL}/pokemon?limit=151`);
  if (!response.ok) {
    throw new Error(`Erreur ${response.status}`);
  }
  const data = await response.json();

  return data.results.map((pokemon) => {
    const id = Number(pokemon.url.split("/").filter(Boolean).pop());
    return {
      id,
      name: pokemon.name,
      image: `${SPRITES_URL}/${id}.png`,
    };
  });
}

export async function fetchPokemon(name) {
  const response = await fetch(
    `${API_URL}/pokemon/${encodeURIComponent(name)}`,
  );
  if (response.status === 404) {
    throw new NotFoundError();
  }
  if (!response.ok) {
    throw new Error(`Erreur ${response.status}`);
  }
  const data = await response.json();

  return {
    id: data.id,
    name: data.name,
    image: `${SPRITES_URL}/other/official-artwork/${data.id}.png`,
    types: data.types.map((entry) => entry.type.name),
    height: data.height / 10,
    weight: data.weight / 10,
    stats: data.stats.map((entry) => ({
      name: entry.stat.name,
      value: entry.base_stat,
    })),
  };
}
