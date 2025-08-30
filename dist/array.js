"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let x = [1, 2, 3];
//Annotating an array with a type annotation
// This is used to specify the type of elements that the array can hold, which helps in catching type errors at compile time and improving code readability.
let fruits = ['apple', 'banana', 'cherry'];
let list = [1, 2];
list.push(3); // now [1, 2, 3]
let mixed = [1, "two", 3];
//console.log('get it bigger: ${mixed[i].toUpperCase()}'); // This will throw an error if mixed[i] is a number
// To fix this, you can use a type guard to check the type before calling toUpperCase
for (let i = 0; i < mixed.length; i++) {
    const item = mixed[i];
    if (typeof item === 'string') {
        console.log(`get it bigger: ${item.toUpperCase()}`);
    }
    else {
        console.log(`digit: ${item}`);
    }
}
//type annotations with multi-dimensional arrays
let matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];
//# sourceMappingURL=array.js.map