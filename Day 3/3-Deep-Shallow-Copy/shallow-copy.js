/*
=========================================================
Topic : Shallow Copy in JavaScript
=========================================================

THEORY

A Shallow Copy creates a new object, but only the
first level of properties is copied.

If an object contains another object (nested object),
the nested object is NOT copied.

Instead, both objects share the SAME reference.

---------------------------------------------------------

Example

Original Object

{

name:"Ali",

address:{

city:"Delhi"

}

}

↓

Shallow Copy

{

name:"Ali",

address -----> Same Object

}

Both original and copied object point to the
same nested object.

---------------------------------------------------------

Methods that create a Shallow Copy

✔ Spread Operator (...)

✔ Object.assign()

---------------------------------------------------------

Important Points

✔ Top-level properties are copied.

✔ Nested objects are shared.

✔ Changing nested data in the copy also changes
the original object.

=========================================================
*/


// =======================================
// Example 1
// Using Spread Operator
// =======================================

const original = {

    name: "Naznin",

    address: {

        city: "Kolkata",

        state: "West Bengal"

    }

};

const copy = {

    ...original

};

console.log("Original Object:");
console.log(original);

console.log("\nCopied Object:");
console.log(copy);


// Modifying nested object

copy.address.city = "Hyderabad";

console.log("\nAfter Changing Copy:");

console.log("Original:");
console.log(original);

console.log("\nCopy:");
console.log(copy);


// =======================================
// Example 2
// Primitive Property
// =======================================

const student = {

    name: "Ali",

    age: 20

};

const studentCopy = {

    ...student

};

studentCopy.name = "Sara";

console.log("\nPrimitive Property Example");

console.log(student);

console.log(studentCopy);


// =======================================
// Example 3
// Using Object.assign()
// =======================================

const employee = {

    id: 101,

    department: {

        name: "IT"

    }

};

const employeeCopy = Object.assign({}, employee);

employeeCopy.department.name = "HR";

console.log("\nObject.assign() Example");

console.log(employee);

console.log(employeeCopy);


// =======================================
// Example 4
// Array Inside Object
// =======================================

const user = {

    name: "John",

    skills: ["JavaScript", "React"]

};

const userCopy = {

    ...user

};

userCopy.skills.push("Node");

console.log("\nArray Reference Example");

console.log(user);

console.log(userCopy);


/*

==================================================

Expected Output

==================================================

Original Object

{

name:"Naznin",

address:{

city:"Kolkata",

state:"West Bengal"

}

}

--------------------------------

After Changing Copy

Original

city:"Hyderabad"

Copy

city:"Hyderabad"

(Because nested object is shared)

--------------------------------

Primitive Property Example

student

{

name:"Ali",

age:20

}

studentCopy

{

name:"Sara",

age:20

}

(Primitive values are copied)

--------------------------------

Array Reference Example

user

{

name:"John",

skills:[

"JavaScript",

"React",

"Node"

]

}

userCopy

{

name:"John",

skills:[

"JavaScript",

"React",

"Node"

]

}

(Both share the same array reference)

==================================================

Interview Notes

✔ Shallow Copy copies only the first level.

✔ Nested objects are NOT duplicated.

✔ Spread Operator creates a shallow copy.

✔ Object.assign() also creates a shallow copy.

✔ Changes to nested objects affect both copies.

==================================================

Interview Question

Q. What is a Shallow Copy?

Answer:

A Shallow Copy creates a new object but copies
only the first level of properties.

Nested objects or arrays are copied by reference,
so both the original and copied objects share the
same nested data.

Example

const obj = {

name:"Ali",

address:{

city:"Delhi"

}

};

const copy = {

...obj

};

copy.address.city = "Mumbai";

Result:

obj.address.city

↓

"Mumbai"

because the nested object is shared.

==================================================

*/