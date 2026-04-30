import type { BlueprintGraph, FormSchema } from "../types";

const commonFields: FormSchema["field_schema"]["properties"] = {
  dynamic_checkbox_group: {
    avantos_type: "checkbox-group",
    type: "array",
    title: "Dynamic Checkbox Group",
  },
  dynamic_object: {
    avantos_type: "object-enum",
    type: "object",
    title: "Dynamic Object",
  },
  email: {
    avantos_type: "short-text",
    format: "email",
    type: "string",
    title: "Email",
  },
  id: {
    avantos_type: "short-text",
    type: "string",
    title: "ID",
  },
  name: {
    avantos_type: "short-text",
    type: "string",
    title: "Name",
  },
  notes: {
    avantos_type: "multi-line-text",
    type: "string",
    title: "Notes",
  },
  multi_select: {
    avantos_type: "multi-select",
    type: "array",
    title: "Multi Select",
  },
};

const makeForm = (id: string): FormSchema => ({
  id,
  name: "test form",
  field_schema: {
    properties: commonFields,
    required: ["id", "name", "email"],
  },
  ui_schema: {
    elements: Object.keys(commonFields).map((field) => ({
      type: "Control",
      scope: `#/properties/${field}`,
      label: commonFields[field].title,
    })),
  },
});

export const mockGraph: BlueprintGraph = {
  id: "bp_01jk766tckfwx84xjcxazggzyc",
  name: "Onboard Customer 0",
  description: "Automated test action",
  nodes: [
    {
      id: "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88",
      type: "form",
      position: { x: 80, y: 240 },
      data: {
        id: "bp_c_a",
        component_key: "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88",
        component_type: "form",
        component_id: "f_01jk7ap2r3ewf9gx6a9r09gzjv",
        name: "Form A",
        prerequisites: [],
        input_mapping: {},
      },
    },
    {
      id: "form-a4750667-d774-40fb-9b0a-44f8539ff6c4",
      type: "form",
      position: { x: 390, y: 120 },
      data: {
        id: "bp_c_b",
        component_key: "form-a4750667-d774-40fb-9b0a-44f8539ff6c4",
        component_type: "form",
        component_id: "f_01jk7awbhqewgbkbgk8rjm7bv7",
        name: "Form B",
        prerequisites: ["form-47c61d17-62b0-4c42-8ca2-0eff641c9d88"],
        input_mapping: {},
      },
    },
    {
      id: "form-7c26f280-7bff-40e3-b9a5-0533136f52c3",
      type: "form",
      position: { x: 390, y: 370 },
      data: {
        id: "bp_c_c",
        component_key: "form-7c26f280-7bff-40e3-b9a5-0533136f52c3",
        component_type: "form",
        component_id: "f_01jk7aygnqewh8gt8549beb1yc",
        name: "Form C",
        prerequisites: ["form-47c61d17-62b0-4c42-8ca2-0eff641c9d88"],
        input_mapping: {},
      },
    },
    {
      id: "form-0f58384c-4966-4ce6-9ec2-40b96d61f745",
      type: "form",
      position: { x: 720, y: 120 },
      data: {
        id: "bp_c_d",
        component_key: "form-0f58384c-4966-4ce6-9ec2-40b96d61f745",
        component_type: "form",
        component_id: "f_01jk7ap2r3ewf9gx6a9r09gzjv",
        name: "Form D",
        prerequisites: ["form-a4750667-d774-40fb-9b0a-44f8539ff6c4"],
        input_mapping: {},
      },
    },
    {
      id: "form-e15d42df-c7c0-4819-9391-53730e6d47b3",
      type: "form",
      position: { x: 720, y: 370 },
      data: {
        id: "bp_c_e",
        component_key: "form-e15d42df-c7c0-4819-9391-53730e6d47b3",
        component_type: "form",
        component_id: "f_01jk7ap2r3ewf9gx6a9r09gzjv",
        name: "Form E",
        prerequisites: ["form-7c26f280-7bff-40e3-b9a5-0533136f52c3"],
        input_mapping: {},
      },
    },
    {
      id: "form-bad163fd-09bd-4710-ad80-245f31b797d5",
      type: "form",
      position: { x: 1050, y: 240 },
      data: {
        id: "bp_c_f",
        component_key: "form-bad163fd-09bd-4710-ad80-245f31b797d5",
        component_type: "form",
        component_id: "f_01jk7ap2r3ewf9gx6a9r09gzjv",
        name: "Form F",
        prerequisites: [
          "form-0f58384c-4966-4ce6-9ec2-40b96d61f745",
          "form-e15d42df-c7c0-4819-9391-53730e6d47b3",
        ],
        input_mapping: {},
      },
    },
  ],
  edges: [
    { source: "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88", target: "form-a4750667-d774-40fb-9b0a-44f8539ff6c4" },
    { source: "form-47c61d17-62b0-4c42-8ca2-0eff641c9d88", target: "form-7c26f280-7bff-40e3-b9a5-0533136f52c3" },
    { source: "form-a4750667-d774-40fb-9b0a-44f8539ff6c4", target: "form-0f58384c-4966-4ce6-9ec2-40b96d61f745" },
    { source: "form-7c26f280-7bff-40e3-b9a5-0533136f52c3", target: "form-e15d42df-c7c0-4819-9391-53730e6d47b3" },
    { source: "form-0f58384c-4966-4ce6-9ec2-40b96d61f745", target: "form-bad163fd-09bd-4710-ad80-245f31b797d5" },
    { source: "form-e15d42df-c7c0-4819-9391-53730e6d47b3", target: "form-bad163fd-09bd-4710-ad80-245f31b797d5" },
  ],
  forms: [
    makeForm("f_01jk7ap2r3ewf9gx6a9r09gzjv"),
    makeForm("f_01jk7awbhqewgbkbgk8rjm7bv7"),
    makeForm("f_01jk7aygnqewh8gt8549beb1yc"),
  ],
};
