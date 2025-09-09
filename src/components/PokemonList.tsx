import React, { useEffect, useMemo, useState } from "react";
import styles from "./List.module.css";
import type { PokemonListResponse } from "../api/pokemon";
import { getPokemonList } from "../api/pokemon";

export type PokemonListProps = {
  onSelect: (pokemon: { name: string }) => void;
};

function extractIdFromUrl(url: string): string | null {
  const m = /\/pokemon\/(\d+)\/?$/i.exec(url);
  return m ? m[1] : null;
}

export const PokemonList: React.FC<PokemonListProps> = ({ onSelect }) => {
  const [data, setData] = useState<PokemonListResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<string>("");

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getPokemonList()
      .then((list) => {
        if (mounted) {
          setData(list);
          setError(null);
        }
      })
      .catch((err) => {
        if (mounted) setError(err instanceof Error ? err.message : "Error");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const filtered = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    if (!q) return data.results;
    return data.results.filter((p) => p.name.toLowerCase().includes(q));
  }, [data, query]);

  if (loading && !data) return <div>Loading…</div>;
  if (error) return <div role="alert">{error}</div>;
  if (!data) return null;

  return (
    <div className={styles.panel}>
      <div className={styles.header}>PokeReact</div>
      <div className={styles.body}>
        <input
          className={styles.search}
          placeholder="Search Pokemon"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search"
        />
        <ul className={styles.list}>
          {filtered.map((item) => {
            const id = extractIdFromUrl(item.url);
            const sprite = id
              ? `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
              : undefined;
            return (
              <li
                key={item.name}
                className={styles.item}
                onClick={() => onSelect({ name: item.name })}
                role="button"
                aria-label={`Open ${item.name}`}
              >
                {sprite && (
                  <img className={styles.icon} src={sprite} alt={item.name} />
                )}
                <div className={styles.name}>{item.name}</div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};
