const insertFields = [
  {
    fieldType: "group",
    fieldUuid: "f9431ccb-7627-4a09-8256-0d6f9eebb253",
    fieldMeta: {
      fieldDataTypes: ["object"],
      label: "Variations",
      identifier: "options",
      defaultValue: {},
      explanation: "",
      filler: "Add Option",
      mandatory: false,
    },
    conditions: {
      visibility: {
        visibleWhenIdentifiersEqualAnyOf: {
          mode: ["insert"],
        },
      },
    },
    group: [
      {
        fieldType: "text",
        fieldUuid: "b9b7c98b-737f-4668-9c54-7d74851c57b5",
        fieldMeta: {
          fieldDataTypes: ["string"],
          label: "Query Title",
          identifier: "queryName",
          defaultValue: "match_documents",
          explanation: "Name of the query used to match documents",
          mandatory: false,
        },
      },
    ],
  },
];


const updateFields = [...insertFields];
console.log(JSON.stringify(updateFields));