//Enums (short for enumerations) are a special TypeScript feature used to define a named set of constant values — like labels for numbers or strings.
//They're useful when a variable should only be allowed to take a limited set of values.

enum Direction {
  Up,
  Down,
  Left,
  Right
}

let move: Direction = Direction.Up;
console.log(move); // 0 here, 0 means Up, 1 means Down, etc. because enums are key value pairs starting from 0 by default

enum DaysOfWeek {
    Sunday,
    Monday,
    Tuesday,
    Wednesday,
    Thursday,
    Friday,
    Saturday
}
const today: DaysOfWeek = DaysOfWeek.Wednesday; // Assigning the enum value for Wednesday, so today holds the value 3
// The enum values are automatically assigned starting from 0, so Sunday is 0, Monday is 1, Tuesday is 2, and so on. 
//keys here are the names of the days, and values are numbers starting from 0.
console.log(today); // Output: 3
// You can also access the name of the day using the enum:
console.log(`Today is: ${DaysOfWeek[today]}`); // Output: Today is: Wednesday

enum Color {
  Red = "RED",
  Green = "GREEN",
  Blue = "BLUE"
}

let favorite: Color = Color.Blue;
console.log(favorite); // Output: BLUE