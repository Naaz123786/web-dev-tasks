/*
=========================================================
Topic : Constructor Functions in JavaScript
=========================================================

THEORY

Before ES6 Classes were introduced, JavaScript used
Constructor Functions to create multiple objects
with the same structure and behavior.

A Constructor Function is a normal function
that is called using the new keyword.

Convention:

Constructor function names start with a capital letter.

Example

function User(name){

    this.name = name;

}

const user1 = new User("Ali");

---------------------------------------------------------

Purpose

Without Constructor Function

const user1 = {
    name:"Ali"
};

const user2 = {
    name:"Sara"
};

const user3 = {
    name:"John"
};

Repeated code.

---------------------------------------------------------

With Constructor Function

function User(name){

    this.name = name;

}

const user1 = new User("Ali");
const user2 = new User("Sara");
const user3 = new User("John");

Reusable structure.

=========================================================
*/


// ======================================
// Example 1
// Basic Constructor Function
// ======================================

function User(name, age){

    this.name = name;

    this.age = age;

}

const user1 = new User("Naznin",22);

const user2 = new User("Sara",21);

console.log("Example 1");

console.log(user1);

console.log(user2);


// ======================================
// Example 2
// Constructor with Method
// ======================================

function Student(name, course){

    this.name = name;

    this.course = course;

    this.introduce = function(){

        return `Hi, I am ${this.name}`;

    };

}

const student1 = new Student(

    "Ali",

    "MCA"

);

console.log("\nExample 2");

console.log(

    student1.introduce()

);


// ======================================
// Example 3
// Multiple Instances
// ======================================

const student2 = new Student(

    "John",

    "BCA"

);

console.log("\nExample 3");

console.log(student1.name);

console.log(student2.name);


// ======================================
// Example 4
// Instance Check
// ======================================

console.log("\nExample 4");

console.log(

    user1 instanceof User

);

console.log(

    student1 instanceof Student

);


// ======================================
// Example 5
// Dynamic Properties
// ======================================

user1.city = "Kolkata";

console.log("\nExample 5");

console.log(user1);


// ======================================
// Example 6
// Shared Structure
// ======================================

function Employee(

    name,

    department

){

    this.name = name;

    this.department = department;

}

const emp1 = new Employee(

    "David",

    "IT"

);

const emp2 = new Employee(

    "Alex",

    "HR"

);

console.log("\nExample 6");

console.log(emp1);

console.log(emp2);



/*

==================================================

Expected Output

==================================================

Example 1

User {

name:"Naznin",

age:22

}

User {

name:"Sara",

age:21

}

--------------------------------

Example 2

Hi, I am Ali

--------------------------------

Example 3

Ali

John

--------------------------------

Example 4

true

true

--------------------------------

Example 5

User {

name:"Naznin",

age:22,

city:"Kolkata"

}

--------------------------------

Example 6

Employee {

name:"David",

department:"IT"

}

Employee {

name:"Alex",

department:"HR"

}

==================================================

Internal Working

new User("Ali",20)

↓

Create Empty Object

{}

↓

Bind this

↓

this.name="Ali"

↓

this.age=20

↓

Return Object

==================================================

Interview Notes

✔ Constructor Functions create multiple objects.

✔ Called using new keyword.

✔ this refers to the newly created object.

✔ Constructor names usually start with
a capital letter.

✔ instanceof checks object type.

✔ Classes are built on top of Constructor Functions.

==================================================

Interview Questions

Q1. What is a Constructor Function?

Answer:

A Constructor Function is a function used to
create and initialize objects using the new keyword.

------------------------------------------------

Q2. Why use Constructor Functions?

Answer:

To avoid repeating object creation code and
provide a reusable object template.

------------------------------------------------

Q3. What does this refer to?

Answer:

Inside a Constructor Function, this refers
to the newly created object.

------------------------------------------------

Q4. How can we check if an object was created
from a Constructor Function?

Answer:

Using instanceof

Example

user1 instanceof User

Returns

true

==================================================

*/