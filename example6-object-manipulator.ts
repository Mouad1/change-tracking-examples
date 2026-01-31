import { ObjectManipulator } from "@mbmj/change-tracking";

const obj: any = {};

console.log("=== Setting nested properties ===");
// Set nested properties (creates intermediate objects/arrays)
ObjectManipulator.setPropertyValue(obj, "user.profile.name", "John");
ObjectManipulator.setPropertyValue(obj, "user.profile.age", 30);
ObjectManipulator.setPropertyValue(obj, "tags.0", "admin");
ObjectManipulator.setPropertyValue(obj, "tags.1", "developer");

console.log("Object after setting properties:", JSON.stringify(obj, null, 2));
/*
{
  user: {
    profile: {
      name: 'John',
      age: 30
    }
  },
  tags: ['admin', 'developer']
}
*/

console.log("\n=== Getting nested properties ===");
// Get nested properties
const name = ObjectManipulator.getPropertyValue(obj, "user.profile.name");
console.log("Name:", name); // 'John'

const missing = ObjectManipulator.getPropertyValue(obj, "user.email", "N/A");
console.log("Missing property with default:", missing); // 'N/A'

console.log("\n=== Deleting properties ===");
// Delete properties
ObjectManipulator.deleteProperty(obj, "user.profile.age");
console.log("After deleting age:", obj.user.profile);

console.log("\n=== Array operations ===");
// Array operations - use numeric notation for array indices
// Insert "tester" between existing elements
ObjectManipulator.setPropertyValue(obj, "tags.2", "tester");
console.log("After adding at index 2:", obj.tags);

// Update element at index 0
ObjectManipulator.setPropertyValue(obj, "tags.0", "superadmin");
console.log("After updating index 0:", obj.tags);

// Delete element at index 1
ObjectManipulator.deleteProperty(obj, "tags.1");
console.log("After deleting index 1:", obj.tags);

console.log("\n=== Final object ===");
console.log(JSON.stringify(obj, null, 2));
