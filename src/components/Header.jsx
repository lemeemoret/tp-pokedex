import { Link } from "react-router";

export function Header() {
  return (
    <header className="app-header">
      <Link to="/">Pokédex</Link>
    </header>
  );
}
