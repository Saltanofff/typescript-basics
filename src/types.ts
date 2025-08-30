// union types
let myVariable: string | number;
myVariable = "Hello"; // valid
myVariable = 42; // valid

//literal types - you create a variable that can only take on specific values
// this is useful for creating a variable that can only take on a specific set of values,
// such as a color or a status code
let myLiteral: "red" | "green" | "blue";
myLiteral = "red"; // valid 

function setColor(color: 'red'| 'green') {
    console.log(`The color is ${color}`);
}

//nullable types
let myNullable: string | null = "text"; // this variable when initilized is a string and contains "text" but can also be null
console.log(myNullable);
myNullable = "Hello"; // valid
myNullable = null; // valid

function processValue(value: string | null): void {
    if (value === null) {
        console.log("Value is null");
    } else {
        console.log(`Value is: ${value}`);
    }
}

//type aliases - this is used to create a new name for a type, which can be useful for simplifying complex types or creating more readable code
type User = {
    name: string;
    age: number;
    email?: string; // optional property
    isActive?: boolean; // optional property
};
const user: User = {
    name: "Alice",
    age: 30,
    email:'',
    isActive: true
};
console.log(user);

type MystringOrNumber = string | number | "fuck";
let myAlias: MystringOrNumber = "Hello"; // valid
myAlias = 42; // valid

type ResponseStatus = "success" | "error" | "pending";

function handleStatus(status: ResponseStatus) {
  if (status === "success") {
    // do something
  }
}

//intersection types - this is used to combine multiple types into one, which can be useful for creating more complex types
type Person = {
    name: string;
    age: number;
};
type Employee = {
    employeeId: number;
    department: string;
};
type Manager = Person & Employee;
const manager: Manager = {
    name: "Bob",
    age: 40,
    employeeId: 123,
    department: "HR"        
};
console.log(manager);
          