/*
=========================================================
Topic : User & Admin Class Hierarchy
=========================================================

THEORY

A hierarchy represents a Parent-Child relationship.

User

↓

Admin

Admin inherits all properties and methods
from User and can also have its own features.

---------------------------------------------------------

Benefits

✔ Code Reuse

✔ Better Organization

✔ Easier Maintenance

✔ Real World Modeling

=========================================================
*/


// ======================================
// Parent Class
// ======================================

class User{

    constructor(

        id,

        name,

        email

    ){

        this.id = id;

        this.name = name;

        this.email = email;

    }

    login(){

        return `${this.name} logged in`;

    }

    logout(){

        return `${this.name} logged out`;

    }

    getProfile(){

        return {

            id:this.id,

            name:this.name,

            email:this.email

        };

    }

}




// ======================================
// Child Class
// ======================================

class Admin extends User{

    constructor(

        id,

        name,

        email,

        role

    ){

        super(

            id,

            name,

            email

        );

        this.role = role;

    }

    deleteUser(userName){

        return `${userName} deleted`;

    }

    manageUsers(){

        return "Managing Users";

    }

}




// ======================================
// Example 1
// User Object
// ======================================

const user1 = new User(

    1,

    "Ali",

    "ali@example.com"

);

console.log("Example 1");

console.log(

    user1.login()

);

console.log(

    user1.logout()

);




// ======================================
// Example 2
// Admin Object
// ======================================

const admin1 = new Admin(

    101,

    "Naznin",

    "admin@example.com",

    "Super Admin"

);

console.log("\nExample 2");

console.log(

    admin1.login()

);

console.log(

    admin1.manageUsers()

);




// ======================================
// Example 3
// Admin Features
// ======================================

console.log("\nExample 3");

console.log(

    admin1.deleteUser(

        "John"

    )

);




// ======================================
// Example 4
// Profile Information
// ======================================

console.log("\nExample 4");

console.log(

    admin1.getProfile()

);




// ======================================
// Example 5
// instanceof
// ======================================

console.log("\nExample 5");

console.log(

    admin1 instanceof Admin

);

console.log(

    admin1 instanceof User

);




// ======================================
// Example 6
// Method Overriding
// ======================================

class Moderator extends User{

    login(){

        return `${this.name}

        logged in as Moderator`;

    }

}

const mod1 = new Moderator(

    201,

    "Sara",

    "sara@example.com"

);

console.log("\nExample 6");

console.log(

    mod1.login()

);




// ======================================
// Example 7
// Hierarchy Check
// ======================================

console.log("\nExample 7");

console.log(

    Object.getPrototypeOf(

        Admin.prototype

    )

    ===

    User.prototype

);




/*

==================================================

Expected Output

==================================================

Example 1

Ali logged in

Ali logged out

--------------------------------

Example 2

Naznin logged in

Managing Users

--------------------------------

Example 3

John deleted

--------------------------------

Example 4

{

id:101,

name:"Naznin",

email:"admin@example.com"

}

--------------------------------

Example 5

true

true

--------------------------------

Example 6

Sara logged in as Moderator

--------------------------------

Example 7

true

==================================================

Hierarchy

User

↓

Admin

↓

Object.prototype

↓

null

==================================================

Method Access

Admin

↓

User Methods

↓

Own Methods

==================================================

Interview Notes

✔ Admin inherits User.

✔ extends creates inheritance.

✔ super() initializes parent properties.

✔ Child classes can add new methods.

✔ Child classes can override methods.

✔ instanceof works through inheritance.

==================================================

Interview Questions

Q1. What is Class Hierarchy?

Answer:

A Class Hierarchy represents parent-child
relationships between classes.

------------------------------------------------

Q2. Why use Inheritance?

Answer:

To reuse code and avoid duplication.

------------------------------------------------

Q3. What does extends do?

Answer:

extends creates a parent-child relationship
between classes.

------------------------------------------------

Q4. Why is super() required?

Answer:

super() calls the parent constructor and
initializes inherited properties.

------------------------------------------------

Q5. What is Method Overriding?

Answer:

Method Overriding occurs when a child class
provides its own implementation of a parent
method.

==================================================

*/