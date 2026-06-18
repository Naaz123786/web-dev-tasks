/*
=========================================================
Topic : Internals of the new Keyword
=========================================================

THEORY

When we write:

const user = new User("Ali",20);

JavaScript performs multiple internal steps.

Many developers think new simply creates an object.

Actually, JavaScript performs FOUR important steps.

---------------------------------------------------------

Step 1

Create Empty Object

{}

---------------------------------------------------------

Step 2

Link Prototype

newObject.__proto__ = User.prototype

---------------------------------------------------------

Step 3

Bind this

this = newObject

---------------------------------------------------------

Step 4

Execute Constructor Function

User.call(newObject)

---------------------------------------------------------

Step 5

Return Object

return newObject

=========================================================
*/


// ======================================
// Constructor Function
// ======================================

function User(name, age){

    this.name = name;

    this.age = age;

}

const user1 = new User(

    "Naznin",

    22

);

console.log("Example 1");

console.log(user1);



/*
Internal Process

new User("Naznin",22)

↓

{}

↓

Link Prototype

↓

this = {}

↓

this.name = "Naznin"

↓

this.age = 22

↓

return object
*/


// ======================================
// Example 2
// Prototype Link
// ======================================

function Student(name){

    this.name = name;

}

Student.prototype.introduce = function(){

    return `Hi, I am ${this.name}`;

};

const student1 = new Student(

    "Ali"

);

console.log("\nExample 2");

console.log(

    student1.introduce()

);


/*
introduce()

is not inside student1

JavaScript finds it inside

Student.prototype
*/


// ======================================
// Example 3
// Checking Prototype
// ======================================

console.log("\nExample 3");

console.log(

    Object.getPrototypeOf(student1)

    ===

    Student.prototype

);


/*
true
*/


// ======================================
// Example 4
// Constructor Return Behavior
// ======================================

function Product(){

    this.name = "Laptop";

    return {

        custom:true

    };

}

const product = new Product();

console.log("\nExample 4");

console.log(product);


/*
When constructor returns an object,

that object replaces the default object.
*/


// ======================================
// Example 5
// Primitive Return Ignored
// ======================================

function Employee(){

    this.name = "David";

    return 100;

}

const employee = new Employee();

console.log("\nExample 5");

console.log(employee);


/*
Primitive values are ignored.

Original object is returned.
*/


// ======================================
// Example 6
// Manual new Implementation
// ======================================

function customNew(

    Constructor,

    ...args

){

    const obj = {};

    Object.setPrototypeOf(

        obj,

        Constructor.prototype

    );

    const result = Constructor.apply(

        obj,

        args

    );

    return typeof result === "object"

        && result !== null

        ? result

        : obj;

}



function Person(name){

    this.name = name;

}

const p1 = customNew(

    Person,

    "Sara"

);

console.log("\nExample 6");

console.log(p1);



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

true

--------------------------------

Example 4

{

custom:true

}

--------------------------------

Example 5

Employee {

name:"David"

}

--------------------------------

Example 6

Person {

name:"Sara"

}

==================================================

What new Does Internally

new User()

↓

Create Empty Object

{}

↓

Link Prototype

↓

Bind this

↓

Execute Constructor

↓

Return Object

==================================================

Prototype Link

student1

↓

Student.prototype

↓

Object.prototype

↓

null

==================================================

Interview Notes

✔ new creates a new object.

✔ new links the object's prototype.

✔ new binds this to the created object.

✔ new executes the constructor.

✔ new returns the created object.

✔ If constructor returns an object,
that object replaces the default object.

✔ Primitive return values are ignored.

==================================================

Interview Questions

Q1. What does the new keyword do?

Answer:

The new keyword:

1. Creates a new object

2. Links the prototype

3. Binds this

4. Executes constructor

5. Returns the object

------------------------------------------------

Q2. Why does a created object access
prototype methods?

Answer:

Because new links the object to the
constructor's prototype.

------------------------------------------------

Q3. What happens if a constructor
returns an object?

Answer:

That object replaces the default object.

------------------------------------------------

Q4. What happens if a constructor
returns a primitive value?

Answer:

The primitive value is ignored and the
newly created object is returned.

------------------------------------------------

Q5. Can we implement our own new keyword?

Answer:

Yes.

By:

✔ Creating an object

✔ Linking prototype

✔ Calling constructor

✔ Returning object

==================================================

*/