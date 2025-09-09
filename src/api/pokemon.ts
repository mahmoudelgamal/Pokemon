const BASE_URL = "https://pokeapi.co/api/v2";

export type PokemonListItem = { name: string; url: string };
export type PokemonListResponse = {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
};

export type PokemonDetail = {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites?: {
    front_default?: string;
    other?: { ["official-artwork"]?: { front_default?: string } };
  };
  types?: { type: { name: string } }[];
  abilities?: { ability: { name: string } }[];
};

const LIST_KEY = "pokemon_list_v1";

export async function getPokemonList(): Promise<PokemonListResponse> {
  const cached = readCachedList();
  if (cached) {
    void refreshList(); // revalidate in background
    return cached;
  }
  return refreshList();
}

async function refreshList(): Promise<PokemonListResponse> {
  const res = await fetch(`${BASE_URL}/pokemon?limit=50`);
  if (!res.ok) throw new Error("Failed to load pokemon list");
  const data: PokemonListResponse = await res.json();
  try {
    localStorage.setItem(LIST_KEY, JSON.stringify(data));
  } catch {}
  return data;
}

function readCachedList(): PokemonListResponse | null {
  try {
    const raw = localStorage.getItem(LIST_KEY);
    return raw ? (JSON.parse(raw) as PokemonListResponse) : null;
  } catch {
    return null;
  }
}

export async function getPokemonByName(name: string): Promise<PokemonDetail> {
  const res = await fetch(`${BASE_URL}/pokemon/${encodeURIComponent(name)}`);
  if (!res.ok) throw new Error("Failed to load pokemon detail");
  return res.json();
}
