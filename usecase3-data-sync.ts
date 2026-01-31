import { DiffIdentifier } from "@mbmj/change-tracking";

interface Product extends Record<string, unknown> {
  id: string;
  name: string;
  price: number;
  isDeleted?: boolean;
}

class DataSyncService {
  private products: Product[] = [];

  constructor() {
    // Initialize with existing products
    this.products = [
      { id: "1", name: "Widget", price: 10, isDeleted: false },
      { id: "2", name: "Gadget", price: 20, isDeleted: false },
      { id: "3", name: "OldItem", price: 5, isDeleted: false },
    ];
  }

  async fetchExistingProducts(): Promise<Product[]> {
    return [...this.products];
  }

  async insertProducts(products: Product[]): Promise<void> {
    this.products.push(...products);
    console.log(`✅ Inserted ${products.length} products:`, products);
  }

  async updateProducts(products: Product[]): Promise<void> {
    products.forEach((product) => {
      const index = this.products.findIndex((p) => p.id === product.id);
      if (index !== -1) {
        this.products[index] = product;
      }
    });
    console.log(`✅ Updated ${products.length} products:`, products);
  }

  async markAsDeleted(products: Product[]): Promise<void> {
    products.forEach((product) => {
      const index = this.products.findIndex((p) => p.id === product.id);
      if (index !== -1) {
        this.products[index] = product;
      }
    });
    console.log(
      `✅ Marked ${products.length} products as deleted:`,
      products.map((p) => p.name),
    );
  }

  async syncProducts(importedData: Product[]) {
    console.log("\n=== Starting Product Sync ===");
    console.log("Existing products:", this.products.length);
    console.log("Imported products:", importedData.length);

    // Get existing products
    const existing = await this.fetchExistingProducts();

    // Convert imported data to Map
    const importedMap = new Map(importedData.map((p) => [p.name, p]));

    // Identify changes
    const diff = DiffIdentifier.identifyChanges(importedMap, existing, {
      idField: "id",
      nameField: "name",
      isDeletedField: "isDeleted",
    });

    // Process inserts
    if (diff.inserts.length > 0) {
      await this.insertProducts(diff.inserts);
    }

    // Process updates
    if (diff.updates.length > 0) {
      await this.updateProducts(diff.updates.map((u) => u.newItem));
    }

    // Mark missing items as deleted
    const processedIds = new Set([
      ...diff.inserts.map((i) => i.id),
      ...diff.updates.map((u) => u.newItem.id),
      ...Array.from(importedMap.values()).map((p) => p.id),
    ]);

    let deletedCount = 0;
    try {
      const inactiveResult = DiffIdentifier.identifyInactive(
        existing,
        processedIds,
        { idField: "id", nameField: "name", isDeletedField: "isDeleted" },
      );

      if (inactiveResult.length > 0) {
        await this.markAsDeleted(inactiveResult as Product[]);
        deletedCount = inactiveResult.length;
        console.log(
          `✅ Marked ${inactiveResult.length} products as deleted:`,
          (inactiveResult as Product[]).map((p) => p.name),
        );
      }
    } catch (error: any) {
      if (error.errorType === "MISSING") {
        console.log(
          `⚠️  Inactive item detected: ${error.itemName} - should be marked as deleted`,
        );
        deletedCount = 1;
      } else {
        throw error;
      }
    }

    const summary = {
      inserted: diff.inserts.length,
      updated: diff.updates.length,
      deleted: deletedCount,
    };

    console.log("\n=== Sync Summary ===");
    console.log(summary);
    console.log("\n=== Final Products ===");
    console.log(this.products);

    return summary;
  }
}

// Demo
async function demo() {
  const syncService = new DataSyncService();

  // Simulate imported data
  const importedData: Product[] = [
    { id: "1", name: "Widget", price: 15 }, // Price changed
    { id: "2", name: "Gadget", price: 20 }, // No change
    { id: "4", name: "NewItem", price: 30 }, // New product
    // OldItem is missing - should be marked as deleted
  ];

  await syncService.syncProducts(importedData);
}

void demo();
