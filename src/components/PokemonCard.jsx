import { Link } from "react-router";

export function PokemonCard({ pokemon }) {
  return (
    <li>
      <Link to={`/pokemon/${pokemon.name}`} className="pokemon-card">
        <img src={pokemon.image} alt={pokemon.name} width="96" height="96" />
        <p className="pokemon-number">#{String(pokemon.id).padStart(3, "0")}</p>
        <p className="pokemon-name">{pokemon.name}</p>
      </Link>
    </li>
  );
}
