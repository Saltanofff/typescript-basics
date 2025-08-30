"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Person {
    greet() {
        console.log("Hello!");
    }
}
// Create an object that adheres to the Person interface
const Sarah = {
    name: "Sarah",
    age: 30,
    greet_two(message) {
        if (message) {
            console.log(`${this.name} says: ${message}`);
        }
        else {
            console.log(`${this.name} says: Hello`);
        }
    },
};
Sarah.greet_two("Hello!");
Sarah.greet_two();
//TypeScript checks if objects meet the interface's requirements, catching type errors early 
//const user: User = { name: "Alice", age: "30" }; // error, age should be number
function greetUser(user) {
    console.log(`Hello, ${user.name}!`);
    if (user.age !== undefined) {
        console.log(`Your age is ${user.age}.`);
    }
}
const dog = {
    name: "Buddy",
    breed: "Golden Retriever"
};
function printPoint(p) {
    console.log(`X: ${p.x}, Y: ${p.y}`);
}
printPoint({ x: 10, y: 20 }); //
//# sourceMappingURL=interface.js.map