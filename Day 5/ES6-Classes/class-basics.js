/*
=========================================================
Topic : ES6 Classes in JavaScript
=========================================================

THEORY

ES6 introduced Classes in JavaScript.

Classes provide a cleaner and more familiar syntax
for creating objects and implementing inheritance.

Important:

Classes are NOT a new object model.

Classes are syntactic sugar over the existing
Prototype-based inheritance system.

---------------------------------------------------------

Before ES6

function User(name){

    this.name = name;

}

---------------------------------------------------------

ES6

class User{

    constructor(name){

        this.name = name;

    }

}

---------------------------------------------------------

Benefits

✔ Cleaner Syntax

✔ Easier Inheritance

✔ Better Readability

✔ OOP Style Development

=========================================================
*/


// ======================================
// Example 1
// Basic Class
// ======================================

class User{

    constructor(name,age){

        this.name = name;

        this.age = age;

    }

}

const user1 = new User(

    "Naznin",

    22

);

console.log("Example 1");

console.log(user1);




// ======================================
// Example 2
// Instance Method
// ======================================

class Student{

    constructor(name){

        this.name = name;

    }

    introduce(){

        return `Hi, I am ${this.name}`;

    }

}

const student1 = new Student(

    "Ali"

);

console.log("\nExample 2");

console.log(

    student1.introduce()

);




// ======================================
// Example 3
// Multiple Objects
// ======================================

const student2 = new Student(

    "John"

);

console.log("\nExample 3");

console.log(student1.name);

console.log(student2.name);




// ======================================
// Example 4
// Class Expression
// ======================================

const Employee = class{

    constructor(name){

        this.name = name;

    }

};

const emp1 = new Employee(

    "David"

);

console.log("\nExample 4");

console.log(emp1);




// ======================================
// Example 5
// Static Method
// ======================================

class Calculator{

    static add(a,b){

        return a+b;

    }

}

console.log("\nExample 5");

console.log(

    Calculator.add(10,20)

);




/*
Static methods belong to the class itself.

They are not available on instances.
*/




// ======================================
// Example 6
// Prototype Verification
// ======================================

class Person{

    greet(){

        return "Hello";

    }

}

const p1 = new Person();

console.log("\nExample 6");

console.log(

    Object.getPrototypeOf(p1)

    ===

    Person.prototype

);




// ======================================
// Example 7
// Class Hoisting
// ======================================

/*

Classes are NOT hoisted like function declarations.

Example

const user = new Demo();

class Demo{}

↓

ReferenceError

*/

console.log("\nExample 7");

console.log(

    "Classes are not fully hoisted"

);




/*

==================================================

Expected Output

==================================================

Example 1

User {

name:"Naznin",

age:22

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

Employee {

name:"David"

}

--------------------------------

Example 5

30

--------------------------------

Example 6

true

--------------------------------

Example 7

Classes are not fully hoisted

==================================================

Class Internals

class User{}

↓

Creates Constructor Function

↓

Methods stored in Prototype

↓

Objects linked through Prototype Chain

==================================================

Interview Notes

✔ Classes are syntactic sugar.

✔ Classes use prototype-based inheritance internally.

✔ constructor() initializes objects.

✔ Methods are stored on the prototype.

✔ static methods belong to the class.

✔ Classes are not hoisted like functions.

==================================================

Interview Questions

Q1. What are ES6 Classes?

Answer:

Classes provide a cleaner syntax for creating
objects and implementing inheritance.

------------------------------------------------

Q2. Are Classes a new inheritance model?

Answer:

No.

Classes are syntactic sugar over JavaScript's
prototype-based inheritance system.

------------------------------------------------

Q3. What is constructor()?

Answer:

constructor() is a special method used to
initialize object properties when an object
is created.

------------------------------------------------

Q4. What are static methods?

Answer:

Static methods belong to the class itself and
are called using the class name.

Example

Calculator.add()

------------------------------------------------

Q5. Are Classes hoisted?

Answer:

Classes are hoisted but remain in the
Temporal Dead Zone (TDZ), therefore they
cannot be accessed before declaration.

==================================================

*/