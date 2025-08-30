"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function addAll(...numbers) {
    let result = 0;
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] !== undefined) {
            result += numbers[i];
        }
        else {
            console.warn('Undefined value encountered, skipping addition.');
        }
    }
    return result;
}
console.log(addAll(1, 2, 3));
console.log(addAll(10, 20, 30, 40));
// function addAll(...numbers: number[]): number {
//   return numbers.reduce((acc, num) => acc + num, 0);
// }
//# sourceMappingURL=index_function_2.js.map