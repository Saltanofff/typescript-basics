"use strict";
// When to Use static Methods
// Utility functions that don’t depend on instance data
// Factory methods (MyClass.createFromJson(...))
// Constants or configuration
// Shared logic that doesn’t need this
Object.defineProperty(exports, "__esModule", { value: true });
// Normal properties are tied to individual objects (instances).
// Static properties are shared across all instances and accessible via the class itself. 
// they are shared across all instances of the class and can be accessed without creating an instance of the class.
//You don’t need to create an instance of AppConfig — the values are just global and accessible through the class.
class AppConfig {
    static version = "1.0.0";
    static environment = "production";
}
console.log(AppConfig.version); // Output: "1.0.0"
//You can use static properties + static methods to control object creation.
class ProductStaticMembers {
    id;
    name;
    static nextId = 1; // Static property to keep track of the next ID
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    static generateNextID() {
        return ProductStaticMembers.nextId++;
    }
    getProductInfo() {
        return `Product ID: ${this.id}, Name: ${this.name}`;
    }
}
//Generate a new product with a unique ID 
const product1static = new ProductStaticMembers(ProductStaticMembers.generateNextID(), "Laptop");
const product2static = new ProductStaticMembers(ProductStaticMembers.generateNextID(), "Smartphone");
console.log(product1static.getProductInfo()); // Output: Product ID: 1, Name: Laptop
console.log(product2static.getProductInfo()); // Output: Product ID: 2, Name: Smartphone
//# sourceMappingURL=class_static_methods.js.map