import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { fetchPokemon, NotFoundError } from "../api";
import { TeamButton } from "../components/TeamButton";

export function PokemonPage() {
  const { name } = useParams();
  const [result, setResult] = useState({
    name: null,
    pokemon: null,
    error: null,
  });

  useEffect(() => {
    let ignore = false;

    fetchPokemon(name)
      .then((pokemon) => {
        if (!ignore) setResult({ name, pokemon, error: null });
      })
      .catch((error) => {
        if (!ignore) setResult({ name, pokemon: null, error });
      });

    return () => {
      ignore = true;
    };
  }, [name]);

  const { pokemon, error } = result;
  const loading = result.name !== name;

  let content;
  if (loading) {
    content = <p>Chargement…</p>;
  } else if (error instanceof NotFoundError) {
    content = <p>Ce Pokémon n'existe pas.</p>;
  } else if (error) {
    content = <p>Impossible de charger ce Pokémon.</p>;
  } else {
    content = (
      <>
        <img src={pokemon.image} alt={pokemon.name} width="280" height="280" />
        <p className="pokemon-number">#{String(pokemon.id).padStart(3, "0")}</p>
        <h1 className="pokemon-name">{pokemon.name}</h1>
        <div className="pokemon-types">
          {pokemon.types.map((type) => (
            <span key={type} className="pokemon-type">
              {type}
            </span>
          ))}
        </div>
        <p>Taille : {pokemon.height} m</p>
        <p>Poids : {pokemon.weight} kg</p>
        <ul className="pokemon-stats">
          {pokemon.stats.map((stat) => (
            <li key={stat.name}>
              {stat.name} : {stat.value}
            </li>
          ))}
        </ul>
        <TeamButton pokemon={pokemon} />
      </>
    );
  }

  return (
    <section className="pokemon-details">
      <Link to="/">Retour à la liste</Link>
      {content}
    </section>
  );
}
