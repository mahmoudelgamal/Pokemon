import { render, screen, waitFor } from "@testing-library/react";
import React from "react";
import { PokemonDetail } from "./PokemonDetail";

describe("PokemonDetail", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("renders detail fields from fetch", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        id: 6,
        name: "charizard",
        height: 17, // in dm
        weight: 905, // in hg
        sprites: {
          front_default: "http://example.com/charizard.png",
          other: {
            "official-artwork": {
              front_default: "http://example.com/charizard_art.png",
            },
          },
        },
        types: [{ type: { name: "flying" } }, { type: { name: "fire" } }],
        abilities: [{ ability: { name: "blaze" } }],
      }),
    } as unknown as Response);

    render(<PokemonDetail name="charizard" />);

    // Wait for the artwork image to appear to ensure data loaded
    await waitFor(() =>
      expect(screen.getByAltText("charizard artwork")).toBeInTheDocument()
    );
    expect(screen.getByText("170 cm")).toBeInTheDocument();
    expect(screen.getByText("90.5 kg")).toBeInTheDocument();
    expect(screen.getByText("flying")).toBeInTheDocument();
    expect(screen.getByText("fire")).toBeInTheDocument();
  });
});
