/*
=========================================================
Topic : Prototype Chain Resolution in JavaScript
=========================================================

THEORY

JavaScript uses Prototype-Based Inheritance.

Every object has an internal reference to another
object called its Prototype.

When we try to access a property, JavaScript first
looks inside the current object.

If the property is not found, JavaScript searches
inside the Prototype.

If still not found, it continues searching through
the Prototype Chain until it reaches null.

This process is called:

Prototype Chain Resolution

---------------------------------------------------------

Property Lookup Process

user.age

↓

Search inside user object

↓

Not Found

↓

Search inside Prototype

↓

Not Found

↓

Search inside Object.prototype

↓

Not Found

↓

null

↓

Return undefined

=========================================================
*/


// ======================================
// Example 1
// Simple Object
// ======================================

const user = {

    name: "Naznin",

    city: "Kolkata"

};

console.log("Example 1");

console.log(user.name);

console.log(user.city);


// ======================================
// Example 2
// Missing Property
// ======================================

console.log("\nExample 2");

console.log(user.age);


/*
Output

undefined

Reason

Property does not exist.
*/


// ======================================
// Example 3
// Accessing Prototype Methods
// ======================================

console.log("\nExample 3");

console.log(user.toString());

console.log(user.hasOwnProperty("name"));


/*
toString()

and

hasOwnProperty()

are not present in user.

They come from Object.prototype.
*/


// ======================================
// Example 4
// Object.getPrototypeOf()
// ======================================

console.log("\nExample 4");

console.log(

    Object.getPrototypeOf(user)

);


// ======================================
// Example 5
// Custom Prototype
// ======================================

const animal = {

    eats: true

};

const dog = {

    bark: true

};

Object.setPrototypeOf(

    dog,

    animal

);

console.log("\nExample 5");

console.log(dog.bark);

console.log(dog.eats);


/*
dog

↓

animal

↓

Object.prototype

↓

null
*/


// ======================================
// Example 6
// Prototype Chain Lookup
// ======================================

const vehicle = {

    wheels: 4

};

const car = {

    brand: "BMW"

};

Object.setPrototypeOf(

    car,

    vehicle

);

console.log("\nExample 6");

console.log(car.brand);

console.log(car.wheels);


/*
brand

Found inside car

wheels

Found inside vehicle
*/


// ======================================
// Example 7
// Prototype Chain End
// ======================================

console.log("\nExample 7");

console.log(car.engine);


/*
Search Flow

car.engine

↓

car

↓

vehicle

↓

Object.prototype

↓

null

↓

undefined
*/


/*

==================================================

Expected Output

==================================================

Example 1

Naznin

Kolkata

--------------------------------

Example 2

undefined

--------------------------------

Example 3

[object Object]

true

--------------------------------

Example 4

Object.prototype

--------------------------------

Example 5

true

true

--------------------------------

Example 6

BMW

4

--------------------------------

Example 7

undefined

==================================================

Prototype Chain Example

dog

↓

animal

↓

Object.prototype

↓

null

==================================================

Interview Notes

✔ Every object has a prototype.

✔ JavaScript searches properties through
the Prototype Chain.

✔ Property lookup starts from the current object.

✔ If not found, JavaScript checks prototypes.

✔ The chain ends at null.

✔ Missing properties return undefined.

==================================================

Interview Questions

Q1. What is a Prototype Chain?

Answer:

A Prototype Chain is a sequence of objects used
by JavaScript to resolve property and method
lookups.

------------------------------------------------

Q2. What happens when a property is not found?

Answer:

JavaScript searches:

Current Object

↓

Prototype

↓

Parent Prototype

↓

null

If still not found,

undefined is returned.

------------------------------------------------

Q3. Why can objects use toString()?

Answer:

Because toString() exists inside
Object.prototype and is inherited through
the Prototype Chain.

------------------------------------------------

Q4. What is the end of the Prototype Chain?

Answer:

null

==================================================

*/