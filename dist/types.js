"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// union types
let myVariable;
myVariable = "Hello"; // valid
myVariable = 42; // valid
//literal types - you create a variable that can only take on specific values
// this is useful for creating a variable that can only take on a specific set of values,
// such as a color or a status code
let myLiteral;
myLiteral = "red"; // valid 
function setColor(color) {
    console.log(`The color is ${color}`);
}
//nullable types
let myNullable = "text"; // this variable when initilized is a string and contains "text" but can also be null
console.log(myNullable);
myNullable = "Hello"; // valid
myNullable = null; // valid
function processValue(value) {
    if (value === null) {
        console.log("Value is null");
    }
    else {
        console.log(`Value is: ${value}`);
    }
}
const user = {
    name: "Alice",
    age: 30,
    email: '',
    isActive: true
};
console.log(user);
let myAlias = "Hello"; // valid
myAlias = 42; // valid
function handleStatus(status) {
    if (status === "success") {
        // do something
    }
}
const manager = {
    name: "Bob",
    age: 40,
    employeeId: 123,
    department: "HR"
};
console.log(manager);
//# sourceMappingURL=types.js.map