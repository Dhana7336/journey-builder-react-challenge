import {
  Background,
  Controls,
  ReactFlow,
  type Edge,
  type Node,
  type NodeMouseHandler,
} from "@xyflow/react";
import { AlertCircle, RefreshCw } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { FormNode } from "./components/FormNode";
import { PrefillPanel } from "./components/PrefillPanel";
import { fetchBlueprintGraph } from "./lib/api";
import { buildFormsById, getFormFields, getFormForNode } from "./lib/graph";
import { prefillSources } from "./lib/prefillSources";
import type { BlueprintGraph, PrefillMapping, PrefillState } from "./types";

const nodeTypes = { formNode: FormNode };

export const App = () => {
  const [graph, setGraph] = useState<BlueprintGraph | null>(null);
  const [loading, setLoading] = useState(true);
  const [fromMock, setFromMock] = useState(false);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [mappings, setMappings] = useState<PrefillState>({});

  const loadGraph = useCallback(async () => {
    setLoading(true);
    const result = await fetchBlueprintGraph();
    setGraph(result.graph);
    setFromMock(result.fromMock);
    setSelectedNodeId((current) => current ?? result.graph.nodes[0]?.id ?? null);
    setMappings(createInitialMappings(result.graph));
    setLoading(false);
  }, []);

  useEffect(() => {
    void loadGraph();
  }, [loadGraph]);

  const formsById = useMemo(() => buildFormsById(graph?.forms ?? []), [graph]);
  const selectedNode = useMemo(
    () => graph?.nodes.find((node) => node.id === selectedNodeId),
    [graph, selectedNodeId],
  );
  const selectedForm = useMemo(() => getFormForNode(selectedNode, formsById), [formsById, selectedNode]);

  const flowNodes: Node[] = useMemo(() => {
    if (!graph) return [];

    return graph.nodes.map((node) => {
      const form = getFormForNode(node, formsById);
      return {
        id: node.id,
        type: "formNode",
        position: node.position,
        data: {
          label: node.data.name,
          selected: node.id === selectedNodeId,
          fieldCount: getFormFields(form).length,
        },
      };
    });
  }, [formsById, graph, selectedNodeId]);

  const flowEdges: Edge[] = useMemo(() => {
    return (graph?.edges ?? []).map((edge) => ({
      id: `${edge.source}-${edge.target}`,
      source: edge.source,
      target: edge.target,
      animated: true,
      style: { strokeWidth: 2 },
    }));
  }, [graph]);

  const onNodeClick: NodeMouseHandler = useCallback((_, node) => {
    setSelectedNodeId(node.id);
  }, []);

  const setMapping = (nodeId: string, fieldKey: string, mapping: PrefillMapping) => {
    setMappings((current) => ({
      ...current,
      [nodeId]: {
        ...(current[nodeId] ?? {}),
        [fieldKey]: mapping,
      },
    }));
  };

  const clearMapping = (nodeId: string, fieldKey: string) => {
    setMappings((current) => {
      const nextNodeMappings = { ...(current[nodeId] ?? {}) };
      delete nextNodeMappings[fieldKey];

      return {
        ...current,
        [nodeId]: nextNodeMappings,
      };
    });
  };

  return (
    <main className="app-shell">
      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="panel-kicker">Journey Builder</p>
            <h1>{graph?.name ?? "Loading graph"}</h1>
          </div>
          <div className="topbar__actions">
            {fromMock ? (
              <span className="status-pill warning">
                <AlertCircle size={15} />
                Mock data
              </span>
            ) : (
              <span className="status-pill">Live endpoint</span>
            )}
            <button className="refresh-button" type="button" onClick={loadGraph}>
              <RefreshCw size={16} />
              Refresh
            </button>
          </div>
        </header>

        <div className="flow-surface">
          {loading ? (
            <div className="loading-state">Loading journey graph</div>
          ) : (
            <ReactFlow
              fitView
              edges={flowEdges}
              nodes={flowNodes}
              nodeTypes={nodeTypes}
              onNodeClick={onNodeClick}
            >
              <Background color="#d7deea" gap={22} />
              <Controls position="bottom-left" />
            </ReactFlow>
          )}
        </div>
      </section>

      {graph ? (
        <PrefillPanel
          graph={graph}
          mappings={mappings}
          selectedForm={selectedForm}
          selectedNode={selectedNode}
          sources={prefillSources}
          onClearMapping={clearMapping}
          onSetMapping={setMapping}
        />
      ) : null}
    </main>
  );
};

const createInitialMappings = (graph: BlueprintGraph): PrefillState => {
  return graph.nodes.reduce<PrefillState>((acc, node) => {
    acc[node.id] = node.data.input_mapping ?? {};
    return acc;
  }, {});
};
