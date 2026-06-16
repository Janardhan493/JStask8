// TASK 14: INVENTORY MANAGEMENT SYSTEM

console.log("\n--- Inventory Management System ---");

const warehouseA = [ { id: 1, name: "Laptop", stock: 10 } ];
const warehouseB = [ { id: 2, name: "Mouse", stock: 50 } ];

const mergedInventory = [...warehouseA, ...warehouseB];
const finalInventory = [...mergedInventory, { id: 3, name: "Keyboard", stock: 25 }];

const [firstItem] = finalInventory;
const { name: pName, stock: pStock } = firstItem;

console.log("Merged & Updated Inventory:", finalInventory);
console.log(`Destructured Product Details: Name = ${pName}, Stock = ${pStock}`);