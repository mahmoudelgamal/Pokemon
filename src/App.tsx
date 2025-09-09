import React, { useState } from "react";
import styles from "./App.module.css";
import { PokemonList } from "./components/PokemonList";
import { PokemonDetail } from "./components/PokemonDetail";

export type SelectedPokemon = { name: string };

export const App: React.FC = () => {
  const [selected, setSelected] = useState<SelectedPokemon | null>(null);

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <PokemonList onSelect={setSelected} />
        {selected ? <PokemonDetail name={selected.name} /> : <div />}
      </div>
    </div>
  );
};
