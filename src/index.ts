// Create a TypeScript program that calculates the area of a rectangle using type annotations
// Write a function that takes a variable number of arguments
// (using rest parameters) and returns their sum
// Create an enum for days of the week and print the current day

//Part 1: Area of the rectangle
function calculateArea(width: number, height: number): number {
  return width * height;
}

const area: number = calculateArea(5, 10);
console.log(`Rectangle area: ${area}`);

// Part 2: Sum with Rest Parameters

function sum(...numbers: number[]): number {
  return numbers.reduce((total, sum) => total + sum, 0);
}

console.log(`Sum of 1, 2, 3: ${sum(1, 2, 3)}`);
console.log(`Sum of 10, 20, 30, 40: ${sum(10, 20, 30, 40)}`);

// Part 3: Enum for Days of the Week

enum Day {
  Sunday = "Sunday",
  Monday = "Monday",
  Tuesday = "Tuesday",
  Wednesday = "Wednesday",
  Thursday = "Thursday",
  Friday = "Friday",
  Saturday = "Saturday",
}

console.log(`Today is ${Day.Monday}`);

// Task

// 1.
// Create an interface Person with properties like name, age, and email.
// Implement this interface in a class Employee and add a method to display employee info

// 2.
// Write a program that uses union types to handle different types of inputs (e.g., string or number)
// You will hava a handleInput function that will take both string and number input, do something based on input type

// 3.
// Create an abstract class Shape with an abstract method calculateArea()
// Extend it with classes like Circle and Rectangle
// Implement calculateArea in child classes

// Testing the functionality
// Test the Employee class
// const emp = new Employee("John Doe", 30, "john.doe@example.com");
// emp.displayInfo();

// Test the union type function
// handleInput("Hello World");
// handleInput(42);

// Test the shape classes
// const circle = new Circle(5);
// console.log(`Circle Area: ${circle.calculateArea()}`);

// const rectangle = new Rectangle(10, 20);
// console.log(`Rectangle Area: ${rectangle.calculateArea()}`);

// Task 1: Interface & Class

interface Person {
  name: string;
  age: number;
  email: string;
}

class Employee implements Person {
  name: string;
  age: number;
  email: string;

  constructor(name: string, age: number, email: string) {
    this.name = name;
    this.age = age;
    this.email = email;
  }

  displayInfo(): void {
    console.log(`Name: ${this.name}`);
    console.log(`Age: ${this.age}`);
    console.log(`Email: ${this.email}`);
  }
}

// Task 2: Union Types

function handleInput(input: string | number) {
  if (typeof input === "string") {
    console.log(`String input: "${input.toUpperCase()}"`);
  } else {
    console.log(`The doubled input ${input * 2}`);
  }
}

//Task 3: Abstract Class

abstract class Shape {
  abstract calculateArea(): number;
}

class Circle extends Shape {
  radius: number;

  constructor(radius: number) {
    super();
    this.radius = radius;
  }

  calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  width: number;
  height: number;

  constructor(width: number, height: number) {
    super();
    this.width = width;
    this.height = height;
  }

  calculateArea(): number {
    return this.width * this.height;
  }
}

//Testing

const emp = new Employee("John Doe", 30, "john.doe@example.com");
emp.displayInfo();

handleInput("Hello World");
handleInput(42);

const circle = new Circle(5);
console.log(`Circle Area: ${circle.calculateArea()}`);

const rectangle = new Rectangle(10, 20);
console.log(`Rectangle Area: ${rectangle.calculateArea()}`);
