import { mockGraph } from "../data/mockGraph";
import type { BlueprintGraph } from "../types";

const endpoint =
  import.meta.env.VITE_GRAPH_ENDPOINT ??
  "http://localhost:3000/api/v1/1/actions/blueprints/bp_01jk766tckfwx84xjcxazggzyc/graph";

export const fetchBlueprintGraph = async (): Promise<{ graph: BlueprintGraph; fromMock: boolean }> => {
  try {
    const response = await fetch(endpoint);
    if (!response.ok) {
      throw new Error(`Graph request failed with ${response.status}`);
    }

    return { graph: (await response.json()) as BlueprintGraph, fromMock: false };
  } catch (error) {
    console.info("Using bundled graph fallback:", error);
    return { graph: mockGraph, fromMock: true };
  }
};
