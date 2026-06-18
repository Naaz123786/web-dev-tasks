/*
=========================================================
Topic : Class Inheritance in JavaScript
=========================================================

THEORY

Inheritance allows one class to acquire the
properties and methods of another class.

ES6 provides inheritance using:

extends

keyword.

---------------------------------------------------------

Parent Class

↓

Child Class

---------------------------------------------------------

Syntax

class Parent{

}

class Child extends Parent{

}

---------------------------------------------------------

Benefits

✔ Code Reusability

✔ Better Organization

✔ Reduced Duplication

✔ OOP Design

=========================================================
*/


// ======================================
// Example 1
// Basic Inheritance
// ======================================

class User{

    constructor(name){

        this.name = name;

    }

    greet(){

        return `Hello ${this.name}`;

    }

}

class Admin extends User{

}

const admin1 = new Admin(

    "Naznin"

);

console.log("Example 1");

console.log(

    admin1.greet()

);




// ======================================
// Example 2
// super()
// ======================================

class Employee{

    constructor(name){

        this.name = name;

    }

}

class Manager extends Employee{

    constructor(name,department){

        super(name);

        this.department = department;

    }

}

const manager1 = new Manager(

    "David",

    "IT"

);

console.log("\nExample 2");

console.log(manager1);




// ======================================
// Example 3
// Child Method
// ======================================

class Animal{

    eat(){

        return "Eating";

    }

}

class Dog extends Animal{

    bark(){

        return "Barking";

    }

}

const dog1 = new Dog();

console.log("\nExample 3");

console.log(

    dog1.eat()

);

console.log(

    dog1.bark()

);




// ======================================
// Example 4
// Method Overriding
// ======================================

class Vehicle{

    start(){

        return "Vehicle Started";

    }

}

class Car extends Vehicle{

    start(){

        return "Car Started";

    }

}

const car1 = new Car();

console.log("\nExample 4");

console.log(

    car1.start()

);




// ======================================
// Example 5
// Access Parent Method
// ======================================

class Person{

    greet(){

        return "Hello";

    }

}

class Student extends Person{

    greet(){

        return super.greet() +

        " Student";

    }

}

const student1 = new Student();

console.log("\nExample 5");

console.log(

    student1.greet()

);




// ======================================
// Example 6
// Multi-Level Inheritance
// ======================================

class GrandParent{

    house(){

        return "Grand Parent House";

    }

}

class Parent extends GrandParent{

}

class Child extends Parent{

}

const child1 = new Child();

console.log("\nExample 6");

console.log(

    child1.house()

);




// ======================================
// Example 7
// instanceof
// ======================================

console.log("\nExample 7");

console.log(

    child1 instanceof Child

);

console.log(

    child1 instanceof Parent

);

console.log(

    child1 instanceof GrandParent

);




/*

==================================================

Expected Output

==================================================

Example 1

Hello Naznin

--------------------------------

Example 2

Manager {

name:"David",

department:"IT"

}

--------------------------------

Example 3

Eating

Barking

--------------------------------

Example 4

Car Started

--------------------------------

Example 5

Hello Student

--------------------------------

Example 6

Grand Parent House

--------------------------------

Example 7

true

true

true

==================================================

Inheritance Chain

Child

↓

Parent

↓

GrandParent

↓

Object.prototype

↓

null

==================================================

super()

Used to access:

✔ Parent Constructor

✔ Parent Methods

==================================================

Interview Notes

✔ extends creates inheritance.

✔ Child class inherits methods and properties.

✔ super() calls the parent constructor.

✔ Method overriding replaces parent behavior.

✔ instanceof works across inheritance chains.

✔ JavaScript inheritance still uses prototypes.

==================================================

Interview Questions

Q1. What is Inheritance?

Answer:

Inheritance is a mechanism where one class
acquires the properties and methods of another
class.

------------------------------------------------

Q2. What does extends do?

Answer:

extends creates a parent-child relationship
between classes.

------------------------------------------------

Q3. Why is super() required?

Answer:

super() initializes the parent class before
using this inside the child constructor.

------------------------------------------------

Q4. What is Method Overriding?

Answer:

Method Overriding occurs when a child class
provides its own implementation of a method
already defined in the parent class.

------------------------------------------------

Q5. Does JavaScript use classical inheritance?

Answer:

No.

JavaScript uses prototype-based inheritance.

ES6 Classes only provide a cleaner syntax.

==================================================

*/