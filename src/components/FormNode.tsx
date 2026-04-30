import { Handle, Position, type NodeProps } from "@xyflow/react";

type FormNodeData = {
  label: string;
  selected: boolean;
  fieldCount: number;
};

export const FormNode = ({ data }: NodeProps) => {
  const nodeData = data as FormNodeData;

  return (
    <div className={`form-node ${nodeData.selected ? "is-selected" : ""}`}>
      <Handle className="node-handle" position={Position.Left} type="target" />
      <div className="form-node__eyebrow">Form</div>
      <div className="form-node__title">{nodeData.label}</div>
      <div className="form-node__meta">{nodeData.fieldCount} fillable fields</div>
      <Handle className="node-handle" position={Position.Right} type="source" />
    </div>
  );
};
