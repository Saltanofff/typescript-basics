"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class AbstractEntity {
    id;
    name;
    static nextId = 1;
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    static generateNextID() {
        return AbstractEntity.nextId++;
    }
}
// abstract class	Cannot be instantiated directly. Only subclassed.
// private static nextId	Shared among all instances, used to generate unique IDs. It's private so only this class can access it.
// protected constructor	Cannot directly create an AbstractEntity (because it’s abstract and the constructor is protected). But child classes can call super().
// generateNextID()	A static method (no instance needed) to give the next unique ID.
// abstract getEntityInfo()	Forces any child class to implement this method.
class Entity extends AbstractEntity {
    constructor(id, name) {
        super(id, name);
    }
    getEntityInfo() {
        return `ID: ${this.id}, Name: ${this.name}`;
    }
}
class AnotherEntity extends AbstractEntity {
    constructor(id, name) {
        super(id, name);
    }
    getEntityInfo() {
        return `ID: ${this.id}, Name: ${this.name}, Additional Info: ...`;
    }
}
const entity1 = new Entity(AbstractEntity.generateNextID(), "Widget");
const entity2 = new AnotherEntity(AbstractEntity.generateNextID(), "Gadget");
console.log(entity1.getEntityInfo()); // Might log: ID: 1, Name: Widget
console.log(entity2.getEntityInfo()); // Might log: ID: 2, Name: Gadget
//# sourceMappingURL=polymorphism.js.map