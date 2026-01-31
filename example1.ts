import { 
  DocumentChangeParser, 
  ChangeBuilder, 
  DiffIdentifier,
  ObjectManipulator 
} from "@mbmj/change-tracking";

// Original object
const user = {
  name: "John Doe",
  age: 25,
  email: "john@example.com"
};

// Create changes
const changes = [
  ChangeBuilder.updateStringChange("name", "Hakimi achraf"),
  ChangeBuilder.updateNumberChange("age", 32)
];


// Apply changes (creates a new object, original is unchanged)
const updatedUser = DocumentChangeParser.getCopyWithChanges(user, changes);
console.log("Updated user:", updatedUser); // { name: 'Hakimi achraf', age: 32, email: 'john@example.com' }
console.log("Original user:", user); // { name: 'John Doe', age: 25, email: 'john@example.com' }