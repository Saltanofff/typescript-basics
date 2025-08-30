"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//tuple is defined as a fixed-length array with specific types at each position 
let article1 = [1, "Intro to TypeScript", true];
let article = [1, "TypeScript Basics", true];
// article[0] = 2; // Error: Cannot assign to '0' because it is a read-only property
//assigning a tuple to a variable
article = [2, "Advanced TypeScript", false]; // Valid, as long as the structure matches
//article.push("New Item"); // Error: Property 'push' does not exist on type 'readonly [number, string, boolean]'
//Destructuring a tuple into individual variables. Each variable gets the value from the corresponding position in the array.
//This assumes that the tuple has exactly three elements, and their types are known.
// If the tuple has fewer or more elements, TypeScript will raise an error.
// This is useful for extracting values from a tuple into separate variables for easier access and manipulation.
// The types of the variables will be inferred from the tuple's types.
// If the tuple is readonly, the variables will also be readonly.
const [id, title, isPublished] = article;
//# sourceMappingURL=tuple.js.map