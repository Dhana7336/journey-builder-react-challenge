import type { BlueprintEdge, BlueprintGraph, BlueprintNode, FormField, FormSchema } from "../types";

export const buildFormsById = (forms: FormSchema[]) => {
  return new Map(forms.map((form) => [form.id, form]));
};

export const buildNodesById = (nodes: BlueprintNode[]) => {
  return new Map(nodes.map((node) => [node.id, node]));
};

export const getFormForNode = (
  node: BlueprintNode | undefined,
  formsById: Map<string, FormSchema>,
) => {
  if (!node) return undefined;
  return formsById.get(node.data.component_id);
};

export const getFormFields = (form: FormSchema | undefined): FormField[] => {
  if (!form) return [];

  const required = new Set(form.field_schema.required ?? []);
  const properties = form.field_schema.properties;
  const orderedKeys =
    form.ui_schema?.elements
      ?.map((element) => element.scope?.replace("#/properties/", ""))
      .filter((key): key is string => Boolean(key && properties[key])) ?? Object.keys(properties);

  return orderedKeys
    .filter((key) => properties[key].avantos_type !== "button")
    .map((key) => {
      const schema = properties[key];
      return {
        key,
        label: schema.title ?? toTitleCase(key),
        type: schema.format ?? schema.avantos_type ?? schema.type ?? "field",
        required: required.has(key),
      };
    });
};

export const getUpstreamNodes = (
  selectedNodeId: string,
  graph: BlueprintGraph,
  matchDepth: (depth: number) => boolean,
) => {
  const nodesById = buildNodesById(graph.nodes);
  const incomingByTarget = graph.edges.reduce<Map<string, BlueprintEdge[]>>((acc, edge) => {
    const edges = acc.get(edge.target) ?? [];
    edges.push(edge);
    acc.set(edge.target, edges);
    return acc;
  }, new Map());

  const matches: Array<{ node: BlueprintNode; depth: number }> = [];
  const queue: Array<{ nodeId: string; depth: number }> = [{ nodeId: selectedNodeId, depth: 0 }];
  const visited = new Set<string>([selectedNodeId]);

  while (queue.length > 0) {
    const current = queue.shift()!;
    for (const edge of incomingByTarget.get(current.nodeId) ?? []) {
      if (visited.has(edge.source)) continue;
      visited.add(edge.source);

      const depth = current.depth + 1;
      const node = nodesById.get(edge.source);
      if (!node) continue;

      if (matchDepth(depth)) {
        matches.push({ node, depth });
      }

      queue.push({ nodeId: edge.source, depth });
    }
  }

  return matches;
};

export const toTitleCase = (value: string) => {
  return value
    .replace(/[_-]/g, " ")
    .replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.slice(1));
};
