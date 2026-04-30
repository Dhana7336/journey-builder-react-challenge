import { Database, Link2, X } from "lucide-react";
import { useMemo, useState } from "react";
import type {
  BlueprintGraph,
  BlueprintNode,
  FormField,
  FormSchema,
  PrefillDataSource,
  PrefillMapping,
  PrefillState,
} from "../types";
import { buildFormsById, getFormFields } from "../lib/graph";
import { PrefillModal } from "./PrefillModal";

type Props = {
  graph: BlueprintGraph;
  selectedNode: BlueprintNode | undefined;
  selectedForm: FormSchema | undefined;
  sources: PrefillDataSource[];
  mappings: PrefillState;
  onSetMapping: (nodeId: string, fieldKey: string, mapping: PrefillMapping) => void;
  onClearMapping: (nodeId: string, fieldKey: string) => void;
};

export const PrefillPanel = ({
  graph,
  selectedNode,
  selectedForm,
  sources,
  mappings,
  onSetMapping,
  onClearMapping,
}: Props) => {
  const [activeField, setActiveField] = useState<FormField | null>(null);
  const fields = useMemo(() => getFormFields(selectedForm), [selectedForm]);
  const formsById = useMemo(() => buildFormsById(graph.forms), [graph.forms]);

  if (!selectedNode) {
    return (
      <aside className="prefill-panel">
        <div className="empty-panel">
          <Database size={28} />
          <h2>Select a form</h2>
          <p>Click a node in the journey to view and edit its prefill mapping.</p>
        </div>
      </aside>
    );
  }

  const nodeMappings = mappings[selectedNode.id] ?? {};
  const configuredCount = Object.keys(nodeMappings).length;

  return (
    <aside className="prefill-panel">
      <header className="prefill-panel__header">
        <p className="panel-kicker">Prefill</p>
        <h2>{selectedNode.data.name}</h2>
        <p>
          {configuredCount} of {fields.length} fields configured
        </p>
      </header>

      <div className="field-list">
        {fields.map((field) => {
          const mapping = nodeMappings[field.key];
          return (
            <button
              className="field-row"
              key={field.key}
              type="button"
              onClick={() => setActiveField(field)}
            >
              <span className="field-row__main">
                <span className="field-row__label">
                  {field.label}
                  {field.required ? <strong>Required</strong> : null}
                </span>
                <span className="field-row__type">{field.type}</span>
              </span>

              {mapping ? (
                <span className="mapping-pill">
                  <Link2 size={14} />
                  <span>
                    {mapping.sourceNodeName ? `${mapping.sourceNodeName}.` : ""}
                    {mapping.sourceFieldLabel}
                  </span>
                  <span
                    aria-label={`Clear ${field.label} mapping`}
                    className="clear-button"
                    role="button"
                    tabIndex={0}
                    onClick={(event) => {
                      event.stopPropagation();
                      onClearMapping(selectedNode.id, field.key);
                    }}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        event.stopPropagation();
                        onClearMapping(selectedNode.id, field.key);
                      }
                    }}
                  >
                    <X size={14} />
                  </span>
                </span>
              ) : (
                <span className="empty-mapping">Choose source</span>
              )}
            </button>
          );
        })}
      </div>

      {activeField ? (
        <PrefillModal
          context={{ graph, selectedNode, formsById }}
          fieldLabel={activeField.label}
          sources={sources}
          onClose={() => setActiveField(null)}
          onSelect={(mapping) => {
            onSetMapping(selectedNode.id, activeField.key, mapping);
            setActiveField(null);
          }}
        />
      ) : null}
    </aside>
  );
};
