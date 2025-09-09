import { render, screen, waitFor, fireEvent } from "@testing-library/react";
import React from "react";
import { PokemonList } from "./PokemonList";

const listResponse = {
  count: 2,
  next: null,
  previous: null,
  results: [
    { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
    { name: "ivysaur", url: "https://pokeapi.co/api/v2/pokemon/2/" },
  ],
};

describe("PokemonList", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  it("renders items from fetch and allows selecting one", async () => {
    vi.spyOn(global, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => listResponse,
    } as unknown as Response);

    const onSelect = vi.fn();
    render(<PokemonList onSelect={onSelect} />);

    await waitFor(() =>
      expect(screen.getByText("bulbasaur")).toBeInTheDocument()
    );
    expect(screen.getByText("ivysaur")).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText("Open bulbasaur"));
    expect(onSelect).toHaveBeenCalledWith({ name: "bulbasaur" });
  });

  it("filters by search query", async () => {
    vi.spyOn(global, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => listResponse,
    } as unknown as Response);
    render(<PokemonList onSelect={() => {}} />);
    await screen.findByText("bulbasaur");
    const search = screen.getByLabelText("Search") as HTMLInputElement;
    fireEvent.change(search, { target: { value: "ivy" } });
    expect(screen.queryByText("bulbasaur")).not.toBeInTheDocument();
    expect(screen.getByText("ivysaur")).toBeInTheDocument();
  });
});
