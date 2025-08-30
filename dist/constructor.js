"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    move() {
        console.log("The animal moves");
    }
}
class Dog extends Animal {
    speak() {
        console.log("Woof!");
    }
}
// You only need to define a constructor if:
// The class needs to accept constructor parameters
// You want to initialize properties
// You need to run setup logic
//Behind the scenes, it’s like:
// class Dog extends Animal {
//     constructor() {
//         super(); // super() is called implicitly because Animal has no constructor
//     }
//     speak(): void {
//         console.log("Woof!");
//     }
// }
class Animal2 {
    name;
    constructor(name) {
        this.name = name;
    }
}
class Dog2 extends Animal2 {
    speak() {
        console.log(`${this.name} says: Woof!`);
    }
}
const dog = new Dog2("Buddy");
dog.speak(); // Buddy says: Woof!
// In Python:
// You can write a child constructor without calling super(), and it will run fine.
// But if you skip super().__init__(), the parent class’s __init__ won’t run, so any initialization there is skipped.
// You can still use methods from the parent class.
// ✅ Python is more flexible, but you must manually call super() to inherit constructor logic.
// In TypeScript:
// If you define a constructor in the child, you must call super() first.
// Otherwise, you get a compiler error: Constructors for derived classes must contain a 'super' call.
// You cannot access this until after calling super().
class Parent {
    name = "Parent";
    constructor() {
        console.log("Parent constructor");
    }
}
class Child extends Parent {
    constructor() {
        // console.log(`Before super ${this.name}`);  // ❌ ERROR!
        super();
        console.log(`After super ${this.name}`);
    }
}
const super_call = new Child();
//# sourceMappingURL=constructor.js.map