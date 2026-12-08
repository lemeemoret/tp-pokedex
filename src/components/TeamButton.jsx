import { MAX_TEAM_SIZE, useTeam } from "../stores/team";

export function TeamButton({ pokemon }) {
  const members = useTeam((state) => state.members);
  const add = useTeam((state) => state.add);
  const remove = useTeam((state) => state.remove);

  const inTeam = members.some((member) => member.id === pokemon.id);
  const full = members.length >= MAX_TEAM_SIZE;

  if (inTeam) {
    return (
      <button onClick={() => remove(pokemon.id)}>Retirer de l'équipe</button>
    );
  }

  return (
    <button disabled={full} onClick={() => add(pokemon)}>
      {full ? "Équipe complète" : "Ajouter à l'équipe"}
    </button>
  );
}
