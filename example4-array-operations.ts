import { DocumentChangeParser, ChangeType, PropertyType } from "@mbmj/change-tracking";

const data = {
  items: ["apple", "banana", "cherry"]
};

console.log("Initial items:", data.items);

// 1. Insert at index 1
const insertChange = {
  changes: [{
    type: ChangeType.CREATE,
    propertyPath: "items@1",
    newValue: "orange",
    newValueType: PropertyType.STRING
  }]
};

DocumentChangeParser.applyChange(data, insertChange);
console.log("After insert at index 1:", data.items); 
// ['apple', 'orange', 'banana', 'cherry']

// 2. Append to end (index -1)
const appendChange = {
  changes: [{
    type: ChangeType.CREATE,
    propertyPath: "items@-1",
    newValue: "grape",
    newValueType: PropertyType.STRING
  }]
};

DocumentChangeParser.applyChange(data, appendChange);
console.log("After append to end:", data.items); 
// ['apple', 'orange', 'banana', 'cherry', 'grape']

// 3. Delete at index 2
const deleteChange = {
  changes: [{
    type: ChangeType.DELETE,
    propertyPath: "items@2"
  }]
};

DocumentChangeParser.applyChange(data, deleteChange);
console.log("After delete at index 2:", data.items); 
// ['apple', 'orange', 'cherry', 'grape']

// 4. Update at index 0
const updateChange = {
  changes: [{
    type: ChangeType.UPDATE,
    propertyPath: "items@0",
    newValue: "mango",
    newValueType: PropertyType.STRING
  }]
};

DocumentChangeParser.applyChange(data, updateChange);
console.log("After update at index 0:", data.items); 
// ['mango', 'orange', 'cherry', 'grape']
