/*
=========================================================
Topic : Prototype-Based Utility Functions
=========================================================

THEORY

Instead of creating the same method for every
object, JavaScript allows methods to be stored
on the prototype.

All instances share the same method.

Benefits

✔ Memory Efficient

✔ Reusable

✔ Faster Object Creation

✔ Shared Behavior

---------------------------------------------------------

Example

function User(name){

    this.name = name;

}

User.prototype.greet = function(){

    return `Hello ${this.name}`;

};

=========================================================
*/


// ======================================
// Example 1
// User Prototype Method
// ======================================

function User(name){

    this.name = name;

}

User.prototype.greet = function(){

    return `Hello ${this.name}`;

};

const user1 = new User("Naznin");

console.log("Example 1");

console.log(

    user1.greet()

);




// ======================================
// Example 2
// Shared Method
// ======================================

const user2 = new User("Ali");

console.log("\nExample 2");

console.log(

    user2.greet()

);

console.log(

    user1.greet === user2.greet

);


/*
Same function reference
*/


// ======================================
// Example 3
// Array Prototype Utility
// ======================================

Array.prototype.first = function(){

    return this[0];

};

const numbers = [

    10,

    20,

    30

];

console.log("\nExample 3");

console.log(

    numbers.first()

);




// ======================================
// Example 4
// Array Prototype Utility
// ======================================

Array.prototype.last = function(){

    return this[this.length - 1];

};

console.log("\nExample 4");

console.log(

    numbers.last()

);




// ======================================
// Example 5
// String Prototype Utility
// ======================================

String.prototype.reverseText = function(){

    return this.split("")

    .reverse()

    .join("");

};

console.log("\nExample 5");

console.log(

    "JavaScript".reverseText()

);




// ======================================
// Example 6
// Custom Object Utility
// ======================================

function Employee(name,salary){

    this.name = name;

    this.salary = salary;

}

Employee.prototype.getDetails = function(){

    return `${this.name} - ${this.salary}`;

};

const emp1 = new Employee(

    "David",

    50000

);

console.log("\nExample 6");

console.log(

    emp1.getDetails()

);




// ======================================
// Example 7
// Prototype Lookup
// ======================================

console.log("\nExample 7");

console.log(

    emp1.hasOwnProperty(

        "name"

    )

);

console.log(

    emp1.hasOwnProperty(

        "getDetails"

    )

);




/*

==================================================

Expected Output

==================================================

Example 1

Hello Naznin

--------------------------------

Example 2

Hello Ali

true

--------------------------------

Example 3

10

--------------------------------

Example 4

30

--------------------------------

Example 5

tpircSavaJ

--------------------------------

Example 6

David - 50000

--------------------------------

Example 7

true

false

==================================================

Memory Comparison

Without Prototype

Object 1

↓

Own Method

Object 2

↓

Own Method

Object 3

↓

Own Method

Multiple Copies

--------------------------------

With Prototype

Object 1

↓

Prototype Method

Object 2

↓

Prototype Method

Object 3

↓

Prototype Method

Single Shared Method

==================================================

Prototype Lookup

emp1.getDetails()

↓

emp1

↓

Not Found

↓

Employee.prototype

↓

Found

==================================================

Interview Notes

✔ Prototype methods are shared.

✔ Shared methods reduce memory usage.

✔ All instances access the same function.

✔ Prototype lookup occurs automatically.

✔ Built-in objects also use prototypes.

==================================================

Interview Questions

Q1. Why use Prototype Methods?

Answer:

To share methods among all instances and
reduce memory consumption.

------------------------------------------------

Q2. What happens when a method is called?

Answer:

JavaScript first searches the object.

If not found, it searches the prototype.

------------------------------------------------

Q3. Why is

user1.greet === user2.greet

true?

Answer:

Because both objects reference the same
prototype method.

------------------------------------------------

Q4. Are Array and String methods
prototype methods?

Answer:

Yes.

Methods like:

push()

map()

filter()

slice()

toUpperCase()

all come from prototypes.

------------------------------------------------

Q5. What is the advantage of prototypes?

Answer:

Memory optimization and method sharing.

==================================================

*/