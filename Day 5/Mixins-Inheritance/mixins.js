/*
=========================================================
Topic : Mixins in JavaScript
=========================================================

THEORY

A Mixin is a technique used to add reusable
behavior to objects or classes without using
traditional inheritance.

Instead of creating long inheritance chains,

Animal

↓

Dog

↓

SuperDog

↓

UltraDog

We can compose behavior using Mixins.

---------------------------------------------------------

Benefits

✔ Code Reusability

✔ Flexible Design

✔ Composition over Inheritance

✔ Avoid Deep Inheritance Trees

=========================================================
*/


// ======================================
// Mixin Objects
// ======================================

const canEat = {

    eat(){

        return "Eating";

    }

};

const canWalk = {

    walk(){

        return "Walking";

    }

};

const canFly = {

    fly(){

        return "Flying";

    }

};


// ======================================
// Example 1
// Object.assign()
// ======================================

const person = {

    name:"Naznin"

};

Object.assign(

    person,

    canEat,

    canWalk

);

console.log("Example 1");

console.log(

    person.eat()

);

console.log(

    person.walk()

);




// ======================================
// Example 2
// Different Combination
// ======================================

const bird = {

    name:"Parrot"

};

Object.assign(

    bird,

    canEat,

    canFly

);

console.log("\nExample 2");

console.log(

    bird.eat()

);

console.log(

    bird.fly()

);




// ======================================
// Example 3
// Class Mixins
// ======================================

class User{

    constructor(name){

        this.name = name;

    }

}

Object.assign(

    User.prototype,

    canEat,

    canWalk

);

const user1 = new User(

    "Ali"

);

console.log("\nExample 3");

console.log(

    user1.eat()

);

console.log(

    user1.walk()

);




// ======================================
// Example 4
// Multiple Behaviors
// ======================================

class Robot{

    constructor(id){

        this.id = id;

    }

}

Object.assign(

    Robot.prototype,

    canWalk,

    canFly

);

const robot1 = new Robot(

    101

);

console.log("\nExample 4");

console.log(

    robot1.walk()

);

console.log(

    robot1.fly()

);




// ======================================
// Example 5
// Logging Mixin
// ======================================

const logger = {

    log(message){

        console.log(

            "LOG:",

            message

        );

    }

};

class Product{

    constructor(name){

        this.name = name;

    }

}

Object.assign(

    Product.prototype,

    logger

);

const product = new Product(

    "Laptop"

);

console.log("\nExample 5");

product.log(

    "Product Created"

);




// ======================================
// Example 6
// Timestamp Mixin
// ======================================

const timeStampMixin = {

    getCurrentTime(){

        return new Date()

        .toLocaleTimeString();

    }

};

const app = {};

Object.assign(

    app,

    timeStampMixin

);

console.log("\nExample 6");

console.log(

    app.getCurrentTime()

);




// ======================================
// Example 7
// Composition Example
// ======================================

const player = {

    name:"John"

};

Object.assign(

    player,

    canEat,

    canWalk,

    logger

);

console.log("\nExample 7");

console.log(

    player.walk()

);

player.log(

    "Player Active"

);




/*

==================================================

Expected Output

==================================================

Example 1

Eating

Walking

--------------------------------

Example 2

Eating

Flying

--------------------------------

Example 3

Eating

Walking

--------------------------------

Example 4

Walking

Flying

--------------------------------

Example 5

LOG: Product Created

--------------------------------

Example 6

Current Time

--------------------------------

Example 7

Walking

LOG: Player Active

==================================================

Mixin Structure

canEat

+

canWalk

+

logger

↓

Object.assign()

↓

Target Object

==================================================

Interview Notes

✔ Mixins add reusable behavior.

✔ Mixins avoid deep inheritance chains.

✔ Object.assign() is commonly used.

✔ Composition is often preferred over inheritance.

✔ Classes and objects can both use Mixins.

==================================================

Interview Questions

Q1. What is a Mixin?

Answer:

A Mixin is a reusable object containing methods
that can be added to other objects or classes.

------------------------------------------------

Q2. Why use Mixins?

Answer:

To reuse behavior without creating complex
inheritance hierarchies.

------------------------------------------------

Q3. How are Mixins implemented?

Answer:

Usually using Object.assign().

------------------------------------------------

Q4. What is Composition over Inheritance?

Answer:

Instead of inheriting everything from a parent,
objects are built by combining smaller reusable
behaviors.

------------------------------------------------

Q5. Can Mixins be used with Classes?

Answer:

Yes.

Mixin methods can be added to class prototypes
using Object.assign().

==================================================

*/