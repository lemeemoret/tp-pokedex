import { Link } from "react-router";
import { MAX_TEAM_SIZE, useTeam } from "../stores/team";

export function TeamPage() {
  const members = useTeam((state) => state.members);
  const remove = useTeam((state) => state.remove);

  return (
    <section>
      <h1>
        Mon équipe ({members.length}/{MAX_TEAM_SIZE})
      </h1>

      {members.length === 0 ? (
        <p>Votre équipe est vide. Ajoutez des Pokémon depuis le Pokédex.</p>
      ) : (
        <ul className="pokemon-grid">
          {members.map((member) => (
            <li key={member.id} className="pokemon-card">
              <Link to={`/pokemon/${member.name}`} className="pokemon-link">
                <img
                  src={member.image}
                  alt={member.name}
                  width="96"
                  height="96"
                />
                <p className="pokemon-number">
                  #{String(member.id).padStart(3, "0")}
                </p>
                <p className="pokemon-name">{member.name}</p>
              </Link>
              <button onClick={() => remove(member.id)}>Retirer</button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
