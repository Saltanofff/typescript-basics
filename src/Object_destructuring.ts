//Constructor with Object Destructuring

interface PersonOptions {
  name: string;
  age?: number;
}

class Person {
  name: string;
  age: number;

  constructor({ name, age = 30 }: PersonOptions) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
  }
}

const person = new Person({ name: 'Alice' });
person.greet(); // Output: Hello, my name is Alice and I am 30 years old.


// Key Points:
// - Destructuring: Directly extracts name and age from the passed object.
// - Default Value: Provides a default value for age if it's not supplied.
// - Type Safety: Ensures that the passed object conforms to the PersonOptions interface.


//Constructor with Single Object Parameter

// interface PersonOptions {
//   name: string;
//   age?: number;
// }

// class Person {
//   name: string;
//   age: number;

//   constructor(options: PersonOptions) {
//     this.name = options.name;
//     this.age = options.age ?? 30;
//   }

//   greet() {
//     console.log(`Hello, my name is ${this.name} and I am ${this.age} years old.`);
//   }
// }

// const person = new Person({ name: 'Alice' });
// person.greet(); 