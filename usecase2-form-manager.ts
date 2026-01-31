import { DocumentChangeParser, ChangeBuilder } from "@mbmj/change-tracking";

class FormManager {
  private initialState: any;
  private currentState: any;
  private changes: any[] = [];
  
  constructor(initialData: any) {
    this.initialState = { ...initialData };
    this.currentState = { ...initialData };
  }
  
  updateField(path: string, value: any) {
    const change = ChangeBuilder.updateStringChange(path, value);
    this.changes.push(change);
    this.currentState = DocumentChangeParser.getCopyWithChanges(
      this.currentState,
      [change]
    );
    console.log(`Field '${path}' updated to '${value}'`);
  }
  
  isDirty(): boolean {
    return this.changes.length > 0;
  }
  
  getChanges() {
    return this.changes;
  }
  
  reset() {
    this.currentState = { ...this.initialState };
    this.changes = [];
    console.log("Form reset to initial state");
  }
  
  getCurrentState() {
    return this.currentState;
  }

  getInitialState() {
    return this.initialState;
  }
}

// Usage
console.log("=== Form Manager Demo ===\n");

const formManager = new FormManager({ 
  name: "John", 
  email: "john@example.com",
  phone: "123-456-7890"
});

console.log("Initial state:", formManager.getInitialState());
console.log("Is dirty?", formManager.isDirty(), "\n");

// User makes changes
formManager.updateField("name", "Jane");
formManager.updateField("email", "jane@example.com");

console.log("\nIs dirty?", formManager.isDirty()); // true
console.log("Number of changes:", formManager.getChanges().length);
console.log("Current state:", formManager.getCurrentState()); 
// { name: 'Jane', email: 'jane@example.com', phone: '123-456-7890' }

console.log("\n=== All Changes ===");
console.log(JSON.stringify(formManager.getChanges(), null, 2));

// Reset the form
console.log("\n=== Resetting Form ===");
formManager.reset();
console.log("Is dirty?", formManager.isDirty()); // false
console.log("Current state after reset:", formManager.getCurrentState());
