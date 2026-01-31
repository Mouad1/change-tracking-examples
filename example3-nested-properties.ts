import { DocumentChangeParser, ChangeBuilder } from "@mbmj/change-tracking";

const company = {
  name: "TechCorp",
  address: {
    street: "123 Main St",
    city: "San Francisco",
    country: "USA"
  },
  employees: {
    count: 50
  }
};

// Update nested properties using dot notation
const changes = [
  ChangeBuilder.updateStringChange("address.city", "New York"),
  ChangeBuilder.updateStringChange("address.street", "456 Broadway"),
  ChangeBuilder.updateNumberChange("employees.count", 75)
];

const updatedCompany = DocumentChangeParser.getCopyWithChanges(company, changes);

console.log("Updated city:", updatedCompany.address.city); // 'New York'
console.log("Updated street:", updatedCompany.address.street); // '456 Broadway'
console.log("Updated employee count:", updatedCompany.employees.count); // 75
console.log("\nOriginal company:", company);
console.log("Updated company:", updatedCompany);
