import React, { useEffect, useState } from "react";
import styles from "./Detail.module.css";
import type { PokemonDetail as D } from "../api/pokemon";
import { getPokemonByName } from "../api/pokemon";

export type PokemonDetailProps = { name: string };

function formatHeight(dm: number) {
  // API height is decimeters → cm
  return `${dm * 10} cm`;
}
function formatWeight(hg: number) {
  // API weight is hectograms → kg
  return `${(hg / 10).toFixed(1)} kg`;
}

export const PokemonDetail: React.FC<PokemonDetailProps> = ({ name }) => {
  const [data, setData] = useState<D | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    getPokemonByName(name)
      .then((d) => {
        if (mounted) {
          setData(d);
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
  }, [name]);

  if (loading && !data) return <div>Loading…</div>;
  if (error) return <div role="alert">{error}</div>;
  if (!data) return null;

  const officialArt =
    data.sprites?.other?.["official-artwork"]?.front_default ??
    data.sprites?.front_default;

  return (
    <div className={styles.panel}>
      <div className={styles.header}>{data.name}</div>
      <div className={styles.body}>
        {officialArt && (
          <img
            className={styles.art}
            src={officialArt}
            alt={`${data.name} artwork`}
          />
        )}
        <div className={styles.table}>
          <div className={styles.row}>
            <div className={`${styles.cell} ${styles.label}`}>Name</div>
            <div className={styles.cell}>{data.name}</div>
          </div>
          <div className={styles.row}>
            <div className={`${styles.cell} ${styles.label}`}>Height</div>
            <div className={styles.cell}>{formatHeight(data.height)}</div>
          </div>
          <div className={styles.row}>
            <div className={`${styles.cell} ${styles.label}`}>Weight</div>
            <div className={styles.cell}>{formatWeight(data.weight)}</div>
          </div>
          <div className={styles.row}>
            <div className={`${styles.cell} ${styles.label}`}>Types</div>
            <div className={styles.cell}>
              {data.types?.map((t) => (
                <div key={t.type.name}>{t.type.name}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
