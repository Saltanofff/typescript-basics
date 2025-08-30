abstract class AbstractEntity {
    private static nextId: number = 1;
    protected constructor(public id: number, protected name: string) {}
    
    static generateNextID(): number {
        return AbstractEntity.nextId++;
    }

    abstract getEntityInfo(): string;
}

// abstract class	Cannot be instantiated directly. Only subclassed.
// private static nextId	Shared among all instances, used to generate unique IDs. It's private so only this class can access it.
// protected constructor	Cannot directly create an AbstractEntity (because it’s abstract and the constructor is protected). But child classes can call super().
// generateNextID()	A static method (no instance needed) to give the next unique ID.
// abstract getEntityInfo()	Forces any child class to implement this method.

class Entity extends AbstractEntity {
    constructor(id: number, name: string) {
        super(id, name);
    }

    getEntityInfo(): string {
        return `ID: ${this.id}, Name: ${this.name}`;
    }
}

class AnotherEntity extends AbstractEntity {
    constructor(id: number, name: string) {
        super(id, name);
    }

    getEntityInfo(): string {
        return `ID: ${this.id}, Name: ${this.name}, Additional Info: ...`;
    }
}

const entity1: AbstractEntity = new Entity(
    AbstractEntity.generateNextID(),
    "Widget"
);

const entity2: AbstractEntity = new AnotherEntity(
    AbstractEntity.generateNextID(),
    "Gadget"
); 
console.log(entity1.getEntityInfo()); // Might log: ID: 1, Name: Widget
console.log(entity2.getEntityInfo()); // Might log: ID: 2, Name: Gadget 

// const entity1: AbstractEntity = ...
// You’re using polymorphism here.
// Even though entity1 is typed as AbstractEntity, it's actually an instance of Entity.
// Same applies to entity2.
// This allows you to store different subclasses under the same base type and treat them uniformly.

// const entity1: AbstractEntity = new Entity(...)
// This uses polymorphism and limits your usage to the interface (contract) of the abstract class.

// You're saying: “I only care that entity1 behaves like an AbstractEntity, not what specific subclass it is.”

// It hides subclass-specific details and forces consistency, so you can not use subclass-specific methods or properties directly on entity1 or entity2.
// This is useful for abstraction, decoupling, and working with collections of heterogeneous objects that share a common interface.