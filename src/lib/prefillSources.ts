import type { PrefillDataSource, PrefillOption, PrefillSourceContext } from "../types";
import { getFormFields, getFormForNode, getUpstreamNodes } from "./graph";

const optionsFromUpstream = (
  context: PrefillSourceContext,
  sourceId: string,
  sourceLabel: string,
  depthMatcher: (depth: number) => boolean,
): PrefillOption[] => {
  const upstream = getUpstreamNodes(context.selectedNode.id, context.graph, depthMatcher);

  return upstream.flatMap(({ node, depth }) => {
    const form = getFormForNode(node, context.formsById);
    return getFormFields(form).map((field) => ({
      id: `${sourceId}:${node.id}:${field.key}`,
      sourceId,
      sourceLabel,
      sourceNodeId: node.id,
      sourceNodeName: node.data.name,
      sourceFieldKey: field.key,
      sourceFieldLabel: field.label,
      helper: `${node.data.name} · ${depth === 1 ? "direct dependency" : `${depth} steps upstream`}`,
    }));
  });
};

export const prefillSources: PrefillDataSource[] = [
  {
    id: "direct-form",
    label: "Direct dependencies",
    getOptions: (context) =>
      optionsFromUpstream(context, "direct-form", "Direct dependency", (depth) => depth === 1),
  },
  {
    id: "transitive-form",
    label: "Transitive dependencies",
    getOptions: (context) =>
      optionsFromUpstream(context, "transitive-form", "Transitive dependency", (depth) => depth > 1),
  },
  {
    id: "global",
    label: "Global data",
    getOptions: () =>
      [
        ["action_id", "Action ID"],
        ["action_name", "Action Name"],
        ["client_org_id", "Client Organization ID"],
        ["client_org_name", "Client Organization Name"],
      ].map(([key, label]) => ({
        id: `global:${key}`,
        sourceId: "global",
        sourceLabel: "Global data",
        sourceFieldKey: key,
        sourceFieldLabel: label,
        helper: "Available to every form",
      })),
  },
];
