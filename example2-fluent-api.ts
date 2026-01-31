import { ChangeBuilder } from "@mbmj/change-tracking";

// Build a change record with multiple operations
const changeRecord = new ChangeBuilder()
  .createString("username", "john_doe")
  .createNumber("score", 100)
  .createObject("settings", { theme: "dark", notifications: true })
  .updateString("email", "john.doe@example.com")
  .build({ 
    createdBy: "system"
  });

console.log("Change Record:", changeRecord);
/*
{
  changes: [
    { type: 'CREATE', propertyPath: 'username', newValue: 'john_doe', newValueType: 'string' },
    { type: 'CREATE', propertyPath: 'score', newValue: 100, newValueType: 'number' },
    { type: 'CREATE', propertyPath: 'settings', newValue: {...}, newValueType: 'object' },
    { type: 'UPDATE', propertyPath: 'email', newValue: 'john.doe@example.com', newValueType: 'string' }
  ],
  createdBy: 'system',
  createdAt: 2026-01-30T...
}
*/
