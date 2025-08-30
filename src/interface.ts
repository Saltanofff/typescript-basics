//Interfaces specify object structure, including property names, types, and optional/required status
//Interfaces document expected object properties and enhance code readability
interface User {
  name: string;
  age?: number; 
}

//Objects or classes adhering to an interface must implement its defined structure and methods
interface Greeter {
  greet(): void;
}

class Person implements Greeter {
  greet() {
    console.log("Hello!");
  }
}
//define an interface Person with a method greet
interface Person_two {
  name: string;
  age: number;
  greet_two(): void;
  greet_two(message: string): void;
}
// Create an object that adheres to the Person interface
const Sarah: Person_two = {
  name: "Sarah",
  age: 30,
  greet_two(message?: string): void {
    if (message) {
      console.log(`${this.name} says: ${message}`);
    } else {
      console.log(`${this.name} says: Hello`);
    }
  },
};

Sarah.greet_two("Hello!"); 
Sarah.greet_two();

//TypeScript checks if objects meet the interface's requirements, catching type errors early 
//const user: User = { name: "Alice", age: "30" }; // error, age should be number
function greetUser(user: User): void {
  console.log(`Hello, ${user.name}!`);
  if (user.age !== undefined) {
    console.log(`Your age is ${user.age}.`);
  }
}

//Interfaces are differ from types in that they can be extended, allowing for more complex structures
interface Animal {
  name: string;
}

interface Dog extends Animal {
  breed: string;
}

const dog: Dog = {
  name: "Buddy",
  breed: "Golden Retriever"
};

//Interface in Function Parameters
interface Point {
  x: number;
  y: number;
}

function printPoint(p: Point): void {
  console.log(`X: ${p.x}, Y: ${p.y}`);
}

printPoint({ x: 10, y: 20 }); //