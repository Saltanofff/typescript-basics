"use strict";
// In TypeScript, getters and setters are special kinds of methods called accessors. The language is designed so that:
// When you access product.price, it calls the getter behind the scenes.
// When you assign product.price = 150, it calls the setter behind the scenes.
// So while it looks like you're working with a property, you're actually calling methods.
Object.defineProperty(exports, "__esModule", { value: true });
class ProductExAccessors {
    // private property
    _price;
    constructor(price) {
        this._price = price;
    }
    // Getter
    get price() {
        return this._price;
    }
    // Setter
    set price(value) {
        if (value < 0) {
            throw new Error("Price cannot be negative.");
        }
        this._price = value;
    }
}
const product = new ProductExAccessors(100);
console.log(product.price); // 100 (uses getter)
product.price = 150; // sets new price (uses setter)
console.log(product.price); // 150
product.price = -10; // throws error: Price cannot be negative.
// class ProductExAccessors {
//     private _price: number;
//     constructor(private id: number, private name: string) {
//         this._price = 0;
//     }
//     // ...
//     getProductInfo(): string {
//         return `ID: ${this.id}, Name: ${this.name}, Price: $${this._price}`;
//     }
// }
// Equivalent to writing: 
// class ProductExAccessors {
//     private id: number;
//     private name: string;
//     private _price: number;
//     constructor(id: number, name: string) {
//         this.id = id;
//         this.name = name;
//         this._price = 0;
//     }
// }
//this.id and this.name work in getProductInfo() because they are class properties, just declared implicitly via the constructor parameters.
// If you do not add private, public, or protected to constructor parameters, they are just parameters, not class fields.
// ❌ These won't be accessible outside the constructor
// constructor(id: number, name: string) {
//     // 'id' and 'name' are local to constructor only
// }
//# sourceMappingURL=class_accessors.js.map