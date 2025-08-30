// An abstract class is a class that:
// - Cannot be instantiated directly
// - Is meant to be inherited by other classes
// - Can define abstract methods (methods without a body) that must be implemented by child classes
// - Can also have concrete methods (fully implemented methods)

abstract class AbstractClass {
    private static nextId: number = 1; // Static property to keep track of the next ID

    constructor(public id: number, public name: string) {}

    static generateNextID(): number {
        return AbstractClass.nextId++;
    }
}

class Item extends AbstractClass {
    constructor(id: number, name: string) {
        super(id, name);
    }

    getItemInfo(): string {
        return `Item ID: ${this.id}, Name: ${this.name}`;
    }
} 

const item1 = new Item(AbstractClass.generateNextID(), "Book");
const item2 = new Item(AbstractClass.generateNextID(), "Pen");  

// when a class extends another, the parent constructor must be called first using super(...).
// That's because the parent class is responsible for setting up the base part of the object — without calling super(), the object is not fully initialized.
// class Item extends AbstractClass {
//     constructor(id: number, name: string) {
//         console.log(this.id); // ❌ ERROR: 'this' is used before 'super()'
//         super(id, name);
//     }
// }


