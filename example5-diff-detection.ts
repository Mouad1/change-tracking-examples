import { DiffIdentifier } from "@mbmj/change-tracking";

interface Product extends Record<string, unknown> {
  id: string;
  name: string;
  price: number;
  isDeleted?: boolean;
}

// Existing products in database
const existingProducts: Product[] = [
  { id: "1", name: "Widget", price: 10 },
  { id: "2", name: "Gadget", price: 20 },
  { id: "3", name: "OldItem", price: 5 }
];

// New imported data (Map with product name as key)
const importedProducts = new Map<string, Product>([
  ["Widget", { id: "1", name: "Widget", price: 15 }],    // Price changed
  ["Gadget", { id: "2", name: "Gadget", price: 20 }],    // No change
  ["NewItem", { id: "4", name: "NewItem", price: 30 }]   // New product
  // "OldItem" is missing - will be marked as deleted
]);

// Identify changes
const result = DiffIdentifier.identifyChanges(
  importedProducts,
  existingProducts,
  {
    idField: "id",
    nameField: "name",
    isDeletedField: "isDeleted"
  }
);

console.log("New items:", result.inserts);
// [{ id: '4', name: 'NewItem', price: 30 }]

console.log("\nUpdated items:", result.updates);
// [{ oldItem: { id: '1', name: 'Widget', price: 10 }, 
//    newItem: { id: '1', name: 'Widget', price: 15 } }]

// Identify inactive/deleted items
try {
  const inactiveResult = DiffIdentifier.identifyInactive(
    existingProducts,
    new Set(["1", "2", "4"]), // IDs that were processed
    {
      idField: "id",
      nameField: "name",
      isDeletedField: "isDeleted"
    }
  );

  console.log("\nDeleted items:", inactiveResult);
  // [{ id: '3', name: 'OldItem', price: 5, isDeleted: true }]
} catch (error: any) {
  console.log("\nInactive item detected:", error.itemName);
  console.log("This item should be marked as deleted in your system");
}
