"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// arrow function 
// const prevents accidental reassignment (e.g., addWithArrow = 5; would be an error)
const addWithArrow = (num1, num2 = 0) => {
    return num1 + num2;
};
console.log(addWithArrow(5, 10));
// anonymous function
//using const - prevents reassignment, fixed values, for functions that are not intended to be reassigned, const is blocked scoped 
const add = function (num1, num2 = 0) {
    return num1 + num2;
};
console.log(add(5));
//void function, use when no value needs to be returned, for clarity in code
const logMessage = function (message) {
    console.log(message);
};
logMessage("This is a message.");
//never function, use when function will never return a value, e.g., it always throws an error or enters an infinite loop
function throwError(message) {
    throw new Error(message);
}
throwError("This is an error message."); // Uncommenting this line will throw an error at compile time as intended, thats why we use never type
// type Animal = "dog" | "cat" | "bird";
// function handleAnimal(animal: Animal) {
//   switch (animal) {
//     case "dog":
//       console.log("🐶");
//       break;
//     case "cat":
//       console.log("🐱");
//       break;
//     default:
//     const neverAnimal: never = animal; //I'm telling the compiler something should never happen. If it does — throw an error at compile time
//   }
// }
//# sourceMappingURL=index_function_3.js.map