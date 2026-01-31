# Change Tracking - Examples & Use Cases

This repository contains examples and use cases for the [@mbmj/change-tracking](https://github.com/Mouad1/change-tracking) library.

The `@mbmj/change-tracking` library provides tools for tracking, applying, and managing changes to JavaScript/TypeScript objects.

## Installation

```bash
npm install
```

## Running Examples

Each example can be run using npm scripts:

### Basic Examples

```bash
# Example 1: Basic Usage - Simple create and update operations
npm run example1

# Example 2: Fluent API - Building change records with method chaining
npm run example2

# Example 3: Nested Properties - Working with deeply nested object structures
npm run example3

# Example 4: Array Operations - Insert, append, delete, and update array elements
npm run example4

# Example 5: Diff Detection - Identifying changes between datasets
npm run example5

# Example 6: Object Manipulator - Low-level object manipulation utilities
npm run example6
```

### Use Cases

```bash
# Use Case 1: User Profile Management - Track profile updates with audit history
npm run usecase1

# Use Case 2: Form State Manager - Manage form state with dirty checking
npm run usecase2

# Use Case 3: Data Synchronization - Sync imported data with existing records
npm run usecase3
```

## Examples Overview

### Example 1: Basic Usage

Demonstrates simple property updates using `ChangeBuilder` and `DocumentChangeParser`. Shows how changes create new objects without mutating the original.

### Example 2: Fluent API

Shows how to build complex change records using the fluent API with method chaining for multiple operations.

### Example 3: Nested Properties

Illustrates working with deeply nested object structures using dot notation for property paths.

### Example 4: Array Operations

Demonstration of array manipulations including:

- Inserting elements at specific indices
- Appending to the end of arrays
- Deleting elements
- Updating existing elements

### Example 5: Diff Detection

Shows how to identify differences between imported and existing datasets, useful for synchronization scenarios.

### Example 6: Object Manipulator

Low-level API demonstration for direct object manipulation, including:

- Setting nested properties
- Getting values with defaults
- Deleting properties
- Array operations with dot notation

## Use Cases

### Use Case 1: User Profile Management

A complete service implementation showing:

- Profile updates with change tracking
- Audit history for all modifications
- Non-destructive updates

### Use Case 2: Form State Manager

Practical form management implementation featuring:

- Dirty state detection
- Change history tracking
- Reset functionality
- Current vs initial state comparison

### Use Case 3: Data Synchronization

Real-world data sync scenario demonstrating:

- Identifying new records to insert
- Detecting updated records
- Marking deleted/inactive items
- Complete sync summary reporting

## Key Features Demonstrated

- ✅ **Non-destructive updates** - Original objects remain unchanged
- ✅ **Nested property access** - Dot notation for deep object structures
- ✅ **Array manipulations** - Insert, update, delete array elements
- ✅ **Change tracking** - Audit trail of all modifications
- ✅ **Diff detection** - Compare datasets and identify changes
- ✅ **Fluent API** - Chainable method calls for readability

## Requirements

- Node.js 18+
- TypeScript 5+

## License

ISC

## Contributing

Feel free to submit issues or pull requests for additional examples or improvements.
