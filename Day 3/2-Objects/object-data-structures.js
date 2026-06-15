/*
=========================================================
Topic : Object Data Structures in JavaScript
=========================================================

THEORY

An Object is a collection of data stored in the
form of key-value pairs.

Syntax

const object = {

    key : value

};

Example

const student = {

    name:"Ali",

    age:22

};

Here,

"name" and "age" are keys.

"Ali" and 22 are values.

---------------------------------------------------------

Objects are Reference Types.

Example

const a = {

name:"Ali"

};

const b = a;

Both variables point to the same object.

Changing one reference changes the original object.

---------------------------------------------------------

Objects are Dynamic.

We can

✔ Add properties

✔ Update properties

✔ Delete properties

at runtime.

---------------------------------------------------------

Objects internally behave similar to

{

"name":"Ali",

"age":22,

"city":"Delhi"

}

=========================================================
*/


// Creating an Object

const student = {

    name: "Naznin",

    age: 22,

    course: "B.Sc IT",

    city: "Kolkata"

};

console.log("Original Object:");

console.log(student);


// Accessing Properties

console.log("\nUsing Dot Notation:");

console.log(student.name);

console.log(student.age);


console.log("\nUsing Bracket Notation:");

console.log(student["course"]);

console.log(student["city"]);


// Adding Property

student.email = "naznin@gmail.com";

console.log("\nAfter Adding email:");

console.log(student);


// Updating Property

student.city = "Hyderabad";

console.log("\nAfter Updating city:");

console.log(student);


// Deleting Property

delete student.course;

console.log("\nAfter Deleting course:");

console.log(student);


// Loop through Object

console.log("\nLooping through Object:");

for (let key in student) {

    console.log(

        key,

        ":",

        student[key]

    );

}


// Object Keys

console.log("\nObject Keys:");

console.log(

    Object.keys(student)

);


// Object Values

console.log("\nObject Values:");

console.log(

    Object.values(student)

);


// Object Entries

console.log("\nObject Entries:");

console.log(

    Object.entries(student)

);


/*
---------------------------------------------------------
Reference Type Example
---------------------------------------------------------
*/

const person1 = {

    name: "Rahul"

};

const person2 = person1;

person2.name = "Aman";

console.log("\nReference Example:");

console.log(person1);

console.log(person2);


/*
---------------------------------------------------------
Dynamic Property Example
---------------------------------------------------------
*/

const employee = {};

employee.id = 101;
employee.name = "Sara";
employee.department = "IT";

console.log("\nDynamic Object:");

console.log(employee);


/*

==================================================

Expected Output

==================================================

Original Object

{

name:"Naznin",

age:22,

course:"B.Sc IT",

city:"Kolkata"

}

--------------------------------

Using Dot Notation

Naznin

22

--------------------------------

Using Bracket Notation

B.Sc IT

Kolkata

--------------------------------

After Adding email

{

name:"Naznin",

age:22,

course:"B.Sc IT",

city:"Kolkata",

email:"naznin@gmail.com"

}

--------------------------------

After Updating city

city:"Hyderabad"

--------------------------------

After Deleting course

course removed

--------------------------------

Reference Example

person1

{

name:"Aman"

}

person2

{

name:"Aman"

}

==================================================

Interview Notes

✔ Objects store data as key-value pairs.

✔ Objects are Reference Types.

✔ Objects are Dynamic.

✔ Dot notation:

object.name

✔ Bracket notation:

object["name"]

✔ Object.keys()

Returns all keys.

✔ Object.values()

Returns all values.

✔ Object.entries()

Returns key-value pairs.

==================================================

Interview Question

Q. Why are Objects called Reference Types?

Answer:

Objects are stored in memory by reference.

When one object variable is assigned to another,

both variables point to the same memory location.

Example

const a = {

name:"Ali"

};

const b = a;

b.name = "Sara";

Now,

a.name

↓

"Sara"

because both references point to the same object.

==================================================

*/