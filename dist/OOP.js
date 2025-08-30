"use strict";
// the constructor is a special method in a class that gets called automatically 
// when you create a new object from that class.
// It’s used to initialize properties (values) of the object.
// To pass values when creating the object
// To set up initial state
// To run setup logic when an object is created
Object.defineProperty(exports, "__esModule", { value: true });
class Product {
    // Property type annotations
    name;
    id;
    constructor(id, name) {
        // Constructor parameters with type annotations
        // Assigning constructor parameters to class properties
        this.id = id;
        this.name = name;
    }
    // Method type annotations
    getProductInfo() {
        // Method return type annotation
        return `Product ID: ${this.id}, Name: ${this.name}`;
    }
}
const product = new Product(1, "Laptop");
console.log(product.getProductInfo()); // Output: Product ID: 1, Name: Laptop
// This code defines a Product class with properties, a constructor, and a method.
//1.
// class User {
//   constructor(public name: string) {}
// }
// This does all three things in one line:
// - Declares the property
// - Marks it public
// - Assigns the constructor parameter to the property
// class User {
//   public name: string;
//   constructor(name: string) {
//     this.name = name;
//   }
// }
// This is why it's called a parameter property
//2. When we need to use super with custom logic - we dont necessarly need to have identical parameters in constructor as in parent, we can cusomize it and 
//then form super to pass it to the parent constructor to be processed
// class Item extends AbstractClass {
//     constructor(name: string) {
//         const id = AbstractClass.generateNextID();
//         super(id, name); // custom logic before calling parent
//     }
// }
//# sourceMappingURL=OOP.js.map