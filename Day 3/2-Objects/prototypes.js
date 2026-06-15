/*
=========================================================
Topic : Prototypes in JavaScript
=========================================================

THEORY

JavaScript is a prototype-based language.

Every object in JavaScript has an internal link
to another object called its Prototype.

This mechanism is known as the Prototype Chain.

---------------------------------------------------------

Prototype Chain

student Object

        ↓

Object.prototype

        ↓

null

---------------------------------------------------------

When we access a property or method,

JavaScript searches in the following order:

Step 1

Current Object

↓

Step 2

Prototype Object

↓

Step 3

Parent Prototype

↓

Step 4

null

If the property is not found,
JavaScript returns undefined.

---------------------------------------------------------

Example

const person = {

name:"Ali"

};

person.toString();

Although we never created toString(),

it works because JavaScript finds it inside

Object.prototype.

---------------------------------------------------------

Advantages of Prototype

✔ Memory Efficient

✔ Code Reusability

✔ Inheritance

✔ Shared Methods

=========================================================
*/


// =====================================
// Example 1
// Object Prototype
// =====================================

const person = {

    name: "Naznin",

    age: 22

};

console.log("Person Object:");

console.log(person);

console.log("\nUsing toString():");

console.log(person.toString());


// =====================================
// Example 2
// Checking Prototype
// =====================================

console.log("\nPrototype of person:");

console.log(

Object.getPrototypeOf(person)

);


// =====================================
// Example 3
// Constructor Function
// =====================================

function Student(name, age){

    this.name = name;

    this.age = age;

}

const s1 = new Student("Ali",20);

const s2 = new Student("Sara",21);

console.log("\nStudent Objects:");

console.log(s1);

console.log(s2);


// =====================================
// Example 4
// Adding Method using Prototype
// =====================================

Student.prototype.introduce = function(){

    return "Hello, My name is " + this.name;

};

console.log("\nPrototype Method:");

console.log(s1.introduce());

console.log(s2.introduce());


// =====================================
// Example 5
// Shared Prototype
// =====================================

console.log("\nChecking Shared Prototype:");

console.log(

s1.__proto__ === s2.__proto__

);


// =====================================
// Example 6
// Adding New Prototype Property
// =====================================

Student.prototype.country = "India";

console.log("\nPrototype Property:");

console.log(s1.country);

console.log(s2.country);


// =====================================
// Example 7
// Own Property vs Prototype Property
// =====================================

console.log("\nOwn Property Check:");

console.log(

s1.hasOwnProperty("name")

);

console.log(

s1.hasOwnProperty("country")

);


// =====================================
// Example 8
// Prototype Chain Lookup
// =====================================

console.log("\nPrototype Chain Example:");

console.log(s1.name);

console.log(s1.country);

console.log(s1.toString());


/*

==================================================

Expected Output

==================================================

Person Object

{

name:"Naznin",

age:22

}

--------------------------------

Using toString()

[object Object]

--------------------------------

Prototype of person

Object.prototype

--------------------------------

Student Objects

Student {

name:"Ali",

age:20

}

Student {

name:"Sara",

age:21

}

--------------------------------

Prototype Method

Hello, My name is Ali

Hello, My name is Sara

--------------------------------

Checking Shared Prototype

true

--------------------------------

Prototype Property

India

India

--------------------------------

Own Property Check

true

false

==================================================

Prototype Chain

s1

↓

Student.prototype

↓

Object.prototype

↓

null

==================================================

Interview Notes

✔ Every object has a prototype.

✔ JavaScript searches properties through
the Prototype Chain.

✔ Prototype allows sharing methods among
multiple objects.

✔ Prototype saves memory because methods
are not duplicated for every object.

✔ hasOwnProperty() checks only the object's
own properties.

✔ Object.getPrototypeOf() returns the
prototype of an object.

==================================================

Interview Question 1

Q. What is a Prototype?

Answer:

A Prototype is an object from which another
object inherits properties and methods.

==================================================

Interview Question 2

Q. What is the Prototype Chain?

Answer:

When JavaScript cannot find a property in the
current object, it searches in its prototype,
then in the parent prototype, and continues
until it reaches null.

Example

Student Object

↓

Student.prototype

↓

Object.prototype

↓

null

==================================================

Interview Question 3

Q. Why do we use Prototype?

Answer:

Prototype provides:

✔ Code Reusability

✔ Memory Optimization

✔ Inheritance

✔ Shared Methods

Instead of creating the same function for every
object, one prototype method can be shared by all
objects created from the same constructor.

==================================================

*/