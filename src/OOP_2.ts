// 1. Encapsulation
// Hiding internal details and exposing only necessary parts via public methods.
class BankAccount {
    private balance: number;

    constructor(initialBalance: number) {
        this.balance = initialBalance;
    }

    deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
        }
    }

    getBalance(): number {
        return this.balance;
    }
}

const account = new BankAccount(1000);
account.deposit(500);
console.log(account.getBalance()); // ✅ 1500
// console.log(account.balance); // ❌ Error: balance is private

// 2. Inheritance
// A child class inherits properties and behavior (methods) from a parent class
class Animal {
    constructor(public name: string) {}

    move(): void {
        console.log(`${this.name} moves`);
    }
}

class Dog extends Animal {
    bark(): void {
        console.log(`${this.name} barks`);
    }
}

const dog = new Dog("Buddy");
dog.move(); // Inherited method
dog.bark(); // Own method

//3. Polymorphism
// Same method name behaves differently based on the object/class

class Parent {
    name: string = "Parent";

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

class Shape {
    area(): number {
        return 0;
    }
}

class Circle extends Shape {
    constructor(public radius: number) {
        super();
    }

    area(): number {
        return Math.PI * this.radius * this.radius;
    }
}

class Square extends Shape {
    constructor(public side: number) {
        super();
    }

    area(): number {
        return this.side * this.side;
    }
}
// Shape[] means: “an array of objects that are of type Shape (or subclasses of Shape)”
// Each item in the array must extend or implement the Shape type.
// This helps with type safety: the compiler will ensure that all objects in shapes follow the structure of Shape.
const shapes: Shape[] = [
    new Circle(5),
    new Square(4),
    new Shape()
];

// shapes: an array (e.g., of Circle, Rectangle, etc.)
// .forEach(...): a method that loops over each item in the array
// shape => { ... }: this is an arrow function
// In this context:
// shape is a variable (like x or item) — it represents each individual object in the array during the loop.
// The code inside { ... } runs for every shape in the shapes array.
shapes.forEach(shape_check => {
    console.log(shape_check.area()); // Calls correct version based on object type
});

// 4. Abstraction
// Hiding complex logic and exposing only essential features, often using abstract classes or interfaces.
abstract class Vehicle {
    constructor(public name: string) {}

    abstract startEngine(): void; // must be implemented by child class

    stopEngine(): void {
        console.log(`${this.name}'s engine stopped.`);
    }
}

class Car extends Vehicle {
    startEngine(): void {
        console.log(`${this.name}'s engine started.`);
    }
}

const car = new Car("Toyota");
car.startEngine();
car.stopEngine();