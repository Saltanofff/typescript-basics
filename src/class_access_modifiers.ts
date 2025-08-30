// type public is default if not specified, so it is not necessary to use it explicitly
// TypeScript classes have three access modifiers: public, private, and protected.
class MyClassPublic {
    public myPublicProperty: string;

    constructor() {
        this.myPublicProperty = "I am public";
    }

    public myPublicMethod(): string {
        return "This is a public method";
    }
}

const myPublicInstance = new MyClassPublic();
console.log(myPublicInstance.myPublicProperty); // Output: I am public
console.log(myPublicInstance.myPublicMethod()); // Output: This is a public method

class MyClassPrivate {
    private myPrivateProperty: string;

    constructor() {
        this.myPrivateProperty = "I am private";
    }
    revealSecret(): string {
        return `The secret is: ${this.myPrivateProperty}`;
    }   
}
    const instancePrivate = new MyClassPrivate();
    console.log(instancePrivate.revealSecret()); // Output: The secret is: I am private. 
    //This is legal because revealSecret() is a method inside the class — so it's allowed to read the private property. (like you access not directly but through a method)
    // console.log(instancePrivate.myPrivateProperty); // Error: Property 'myPrivateProperty'
    // is private and only accessible within class 'MyClassPrivate'

//With private: You control access

class BankAccount {
  private balance: number = 0;

  deposit(amount: number): void {
    if (amount > 0) this.balance += amount;
  }

  getBalance(): number {
    return this.balance;
  }
}
// You control how data is modified (no negative deposits).
// You decide if and how other code can read it (e.g., via getBalance()).
// You prevent misuse or accidental changes.

class Parent {
    protected familyName: string;

    constructor(familyName: string) {
        this.familyName = familyName;
    }
}
class Child extends Parent {
    constructor(familyName: string) {
        super(familyName); // calls the parent constructor - sends the value up to Parent constructor, “I’m constructing a Child object, and part of that setup must go through Parent first
        //The parent class needs to initialize things before the child class can use this
        //You only need to define a constructor in the child class if:
        // - You want to pass arguments to super(...)
        // - You want to add extra setup logic or custom properties in the child 
        // However, you can define just as - class Child extends Parent {}, it does constructor automatically, and use super() under the hood - 
        // inherit the constructor from the parent class.
    }
    getFamilyName(): string {
        return this.familyName; // Accessing protected property from parent class
    }
} 

const child = new Child("Smith");
console.log(child.getFamilyName()); // Output: Smith
// console.log(child.familyName); // Error: Property 'familyName' is protected and only accessible within class 'Parent' and its subclasses
// Protected: You control access, but subclasses can access it.
// It’s like private, but subclasses can see it.


// What if you don’t call super(...)?
// TypeScript will throw an error:
// "Constructors for derived classes must contain a 'super' call."
// Because:
// The parent class needs to initialize things before the child class can use this

//like in python, if you don’t call super() in the child class constructor
//If the child class overrides __init__ and wants to preserve parent initialization, use super().__init__().
//If it doesn’t override __init__, or if it doesn’t care about parent initialization, then no super() is needed.
