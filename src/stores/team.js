import { create } from "zustand";

export const MAX_TEAM_SIZE = 6;

export const useTeam = create((set) => ({
  members: [],

  add: (pokemon) =>
    set((state) => {
      const alreadyIn = state.members.some(
        (member) => member.id === pokemon.id,
      );
      if (alreadyIn || state.members.length >= MAX_TEAM_SIZE) {
        return state;
      }
      return {
        members: [
          ...state.members,
          { id: pokemon.id, name: pokemon.name, image: pokemon.image },
        ],
      };
    }),

  remove: (id) =>
    set((state) => ({
      members: state.members.filter((member) => member.id !== id),
    })),
}));
