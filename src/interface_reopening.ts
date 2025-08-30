interface Settings {
  readonly theme: string;
  font: string;
}

interface Settings {
    sidebar: boolean;
}
const userSettings: Settings = {
  theme: "dark",
  font: "Arial",
  sidebar: true
};
// userSettings.theme = "light"; // Error: Cannot assign to 'theme' because it is a read-only property

//modular development
// This allows you to define interfaces in separate files and import them as needed, promoting code organization
// For example, you can have a file named `settings.ts` with the `Settings` interface defined, and then import it in your main file:
// import { Settings } from './settings';

//progressive enhancement
// TypeScript allows you to start with a simple type definition and gradually enhance it as your application grows. You can start with a basic interface and 
// add more properties or methods later without breaking existing code
// For example, you can start with a basic `User` interface and later add more properties or methods as needed:

//clear separation of concerns
// Interfaces help you define the structure of your data and separate it from the implementation details. 
// This separation allows you to focus on the data structure without worrying about how it will be used or implemented.
// For example, you can define an interface for a `User` object and then implement it in a class or function

//Interfaces allows for polymorphism (abstraction), Guarantee a shape (like a contract), You can separate behavior from implementation - 
// You can define what must be done (interface) and leave the how to different classes.

interface Greeter {
  greet(): void;
}

class User implements Greeter {
  constructor(public name: string) {}

  greet() {
    console.log(`Hi, I'm ${this.name}`);
  }
}

class Admin implements Greeter {
  greet() {
    console.log("Admin reporting in!");
  }
}

function greetUser(user: Greeter) {
  user.greet();
}

const u = new User("Alice");
const a = new Admin();

greetUser(u); // "Hi, I'm Alice"
greetUser(a); // "Admin reporting in!"