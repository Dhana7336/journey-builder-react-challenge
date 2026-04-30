export type FieldSchema = {
  title?: string;
  type?: string;
  format?: string;
  avantos_type?: string;
};

export type FormSchema = {
  id: string;
  name: string;
  description?: string;
  field_schema: {
    properties: Record<string, FieldSchema>;
    required?: string[];
  };
  ui_schema?: {
    elements?: Array<{
      type: string;
      scope?: string;
      label?: string;
    }>;
  };
};

export type BlueprintNode = {
  id: string;
  type: string;
  position: { x: number; y: number };
  data: {
    id: string;
    component_key: string;
    component_type: string;
    component_id: string;
    name: string;
    prerequisites: string[];
    input_mapping: Record<string, PrefillMapping>;
  };
};

export type BlueprintEdge = {
  source: string;
  target: string;
};

export type BlueprintGraph = {
  id: string;
  name: string;
  description?: string;
  nodes: BlueprintNode[];
  edges: BlueprintEdge[];
  forms: FormSchema[];
};

export type FormField = {
  key: string;
  label: string;
  type: string;
  required: boolean;
};

export type PrefillMapping = {
  sourceId: string;
  sourceLabel: string;
  sourceNodeId?: string;
  sourceNodeName?: string;
  sourceFieldKey: string;
  sourceFieldLabel: string;
};

export type PrefillState = Record<string, Record<string, PrefillMapping>>;

export type PrefillOption = PrefillMapping & {
  id: string;
  helper: string;
};

export type PrefillSourceContext = {
  graph: BlueprintGraph;
  selectedNode: BlueprintNode;
  formsById: Map<string, FormSchema>;
};

export type PrefillDataSource = {
  id: string;
  label: string;
  getOptions(context: PrefillSourceContext): PrefillOption[];
};
