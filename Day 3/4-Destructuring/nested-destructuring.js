/*
=========================================================
Topic : Nested Destructuring in JavaScript
=========================================================

THEORY

Nested Destructuring is used when an object or an
array contains another object or array inside it.

Instead of accessing values step by step,

Example

const student = {

    name:"Ali",

    address:{

        city:"Delhi"

    }

};

Normally

student.address.city

We can directly extract it using

const {

    address:{city}

} = student;

---------------------------------------------------------

Nested Destructuring works with

✔ Nested Objects

✔ Nested Arrays

✔ Objects containing Arrays

✔ Arrays containing Objects

It is widely used while working with APIs and
JSON responses.

=========================================================
*/


// ======================================
// Example 1
// Nested Object Destructuring
// ======================================

const student = {

    name: "Naznin",

    age: 22,

    address: {

        city: "Kolkata",

        state: "West Bengal"

    }

};

const {

    address: {

        city,

        state

    }

} = student;

console.log("Nested Object");

console.log(city);

console.log(state);


// ======================================
// Example 2
// Nested Array Destructuring
// ======================================

const numbers = [

    10,

    20,

    [30,40,50]

];

const [

    first,

    second,

    [

        third,

        fourth,

        fifth

    ]

] = numbers;

console.log("\nNested Array");

console.log(first);

console.log(second);

console.log(third);

console.log(fourth);

console.log(fifth);


// ======================================
// Example 3
// Object containing Array
// ======================================

const employee = {

    name:"Sara",

    skills:[

        "JavaScript",

        "React",

        "Node"

    ]

};

const {

    skills:[

        skill1,

        skill2,

        skill3

    ]

} = employee;

console.log("\nObject containing Array");

console.log(skill1);

console.log(skill2);

console.log(skill3);


// ======================================
// Example 4
// Array containing Objects
// ======================================

const users=[

{

name:"Ali",

age:20

},

{

name:"John",

age:25

}

];

const [

{

name:user1

},

{

name:user2

}

]=users;

console.log("\nArray containing Objects");

console.log(user1);

console.log(user2);


// ======================================
// Example 5
// Mixed Nested Structure
// ======================================

const company={

name:"ABC",

employees:[

{

name:"David",

department:{

name:"IT",

location:"Delhi"

}

}

]

};

const{

employees:[

{

department:{

name:departmentName,

location

}

}

]

}=company;

console.log("\nMixed Nested Structure");

console.log(departmentName);

console.log(location);


/*

==================================================

Expected Output

==================================================

Nested Object

Kolkata

West Bengal

--------------------------------

Nested Array

10

20

30

40

50

--------------------------------

Object containing Array

JavaScript

React

Node

--------------------------------

Array containing Objects

Ali

John

--------------------------------

Mixed Nested Structure

IT

Delhi

==================================================

Interview Notes

✔ Nested destructuring extracts values
from nested objects and arrays.

✔ It reduces repetitive code.

✔ Frequently used while handling
JSON and API responses.

✔ Variable names can be renamed
using aliasing.

✔ Works with both objects and arrays.

==================================================

Interview Questions

Q1. What is Nested Destructuring?

Answer:

Nested destructuring is the process of
extracting values from nested objects
or nested arrays directly into variables.

--------------------------------------------

Q2. Why do we use Nested Destructuring?

Answer:

It makes code cleaner, shorter, and avoids
writing long property access chains such as

student.address.city

Instead we can directly write

const {

address:{city}

}=student;

--------------------------------------------

Q3. Can Nested Destructuring be used with
objects and arrays together?

Answer:

Yes.

Example

const data={

user:{

skills:["JS","React"]

}

};

const{

user:{

skills:[firstSkill]

}

}=data;

Result

firstSkill

↓

"JS"

==================================================

*/