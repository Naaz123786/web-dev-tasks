/*
=========================================================
Topic : Object Destructuring in JavaScript
=========================================================

THEORY

Object Destructuring is an ES6 feature that allows
us to extract properties from an object and store
them into variables easily.

Instead of writing

const person = {
    name:"Ali",
    age:20
};

const name = person.name;
const age = person.age;

We can simply write

const {name, age} = person;

---------------------------------------------------------

Advantages

✔ Cleaner code

✔ Less repetition

✔ Easy to read

✔ Used heavily in React and Node.js

=========================================================
*/


// ======================================
// Example 1
// Basic Object Destructuring
// ======================================

const student = {

    name: "Naznin",

    age: 22,

    course: "B.Sc IT"

};

const { name, age, course } = student;

console.log("Name:", name);
console.log("Age:", age);
console.log("Course:", course);


// ======================================
// Example 2
// Renaming Variables
// ======================================

const employee = {

    empName: "Sara",

    salary: 50000

};

const {

    empName: employeeName,

    salary: employeeSalary

} = employee;

console.log("\nRenamed Variables:");

console.log(employeeName);

console.log(employeeSalary);


// ======================================
// Example 3
// Default Values
// ======================================

const user = {

    username: "John"

};

const {

    username,

    city = "Delhi"

} = user;

console.log("\nDefault Value:");

console.log(username);

console.log(city);


// ======================================
// Example 4
// Missing Property
// ======================================

const person = {

    firstName: "Ali"

};

const {

    firstName,

    lastName

} = person;

console.log("\nMissing Property:");

console.log(firstName);

console.log(lastName);


// ======================================
// Example 5
// Function Parameter Destructuring
// ======================================

function displayStudent({

    name,

    age

}){

    console.log("\nStudent Details");

    console.log(name);

    console.log(age);

}

displayStudent({

    name:"David",

    age:24

});


/*

==================================================

Expected Output

==================================================

Name:

Naznin

Age:

22

Course:

B.Sc IT

----------------------------

Renamed Variables

Sara

50000

----------------------------

Default Value

John

Delhi

----------------------------

Missing Property

Ali

undefined

----------------------------

Student Details

David

24

==================================================

Interview Notes

✔ Object destructuring extracts values
from objects.

✔ Variable names should match property names
unless aliasing is used.

✔ Default values can be assigned.

✔ Missing properties return undefined.

✔ Frequently used in React props and APIs.

==================================================

Interview Questions

Q1. What is Object Destructuring?

Answer:

Object destructuring is a JavaScript feature
that extracts properties from an object into
individual variables.

----------------------------------------------

Q2. Why do we use Object Destructuring?

Answer:

It makes code shorter, cleaner, and easier
to read while avoiding repetitive property
access.

----------------------------------------------

Q3. What happens if a property does not exist?

Answer:

The variable becomes undefined unless a
default value is provided.

Example

const user={

name:"Ali"

};

const{

name,

city="Delhi"

}=user;

Output

name → Ali

city → Delhi

==================================================

*/