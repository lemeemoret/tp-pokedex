import { Link } from "react-router";
import { MAX_TEAM_SIZE, useTeam } from "../stores/team";

export function Header() {
  const count = useTeam((state) => state.members.length);

  return (
    <header className="app-header">
      <Link to="/">Pokédex</Link>
      <Link to="/equipe">
        Mon équipe ({count}/{MAX_TEAM_SIZE})
      </Link>
    </header>
  );
}
