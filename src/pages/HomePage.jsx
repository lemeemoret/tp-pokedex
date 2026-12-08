import { useEffect, useState } from "react";
import { fetchPokemonList } from "../api";
import { PokemonCard } from "../components/PokemonCard";

export function HomePage() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        const list = await fetchPokemonList();
        if (!ignore) setPokemons(list);
      } catch (err) {
        if (!ignore) setError(err);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();

    return () => {
      ignore = true;
    };
  }, []);

  if (loading) return <p>Chargement…</p>;
  if (error)
    return <p>Impossible de charger les Pokémon. Réessayez plus tard.</p>;

  return (
    <ul className="pokemon-grid">
      {pokemons.map((pokemon) => (
        <PokemonCard key={pokemon.id} pokemon={pokemon} />
      ))}
    </ul>
  );
}
