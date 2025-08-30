"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const userSettings = {
    theme: "dark",
    font: "Arial",
    sidebar: true
};
class User {
    name;
    constructor(name) {
        this.name = name;
    }
    greet() {
        console.log(`Hi, I'm ${this.name}`);
    }
}
class Admin {
    greet() {
        console.log("Admin reporting in!");
    }
}
function greetUser(user) {
    user.greet();
}
const u = new User("Alice");
const a = new Admin();
greetUser(u); // "Hi, I'm Alice"
greetUser(a); // "Admin reporting in!"
//# sourceMappingURL=interface_reopening.js.map