/*
=========================================================
Topic : Encapsulation using Closures
=========================================================

THEORY

Before Private Fields (#) were introduced,
JavaScript developers used Closures to achieve
Encapsulation.

Encapsulation means:

✔ Hiding Internal Data

✔ Restricting Direct Access

✔ Providing Controlled Access

---------------------------------------------------------

How Closures Help?

A function can remember variables from its
outer scope even after the outer function
has finished execution.

Those variables remain private and cannot
be accessed directly from outside.

=========================================================
*/


// ======================================
// Example 1
// Basic Encapsulation
// ======================================

function createUser(name,password){

    let privatePassword = password;

    return {

        name,

        getPassword(){

            return privatePassword;

        }

    };

}

const user1 = createUser(

    "Naznin",

    "12345"

);

console.log("Example 1");

console.log(user1.name);

console.log(

    user1.getPassword()

);


/*
user1.privatePassword

↓

undefined
*/


// ======================================
// Example 2
// Private Counter
// ======================================

function createCounter(){

    let count = 0;

    return {

        increment(){

            count++;

        },

        getCount(){

            return count;

        }

    };

}

const counter = createCounter();

counter.increment();

counter.increment();

console.log("\nExample 2");

console.log(

    counter.getCount()

);




// ======================================
// Example 3
// Bank Account
// ======================================

function createAccount(balance){

    let currentBalance = balance;

    return {

        deposit(amount){

            currentBalance += amount;

        },

        withdraw(amount){

            if(amount <= currentBalance){

                currentBalance -= amount;

            }

        },

        getBalance(){

            return currentBalance;

        }

    };

}

const account = createAccount(

    1000

);

account.deposit(500);

account.withdraw(300);

console.log("\nExample 3");

console.log(

    account.getBalance()

);




// ======================================
// Example 4
// Read Only Data
// ======================================

function createProfile(){

    let id = 101;

    return {

        getId(){

            return id;

        }

    };

}

const profile = createProfile();

console.log("\nExample 4");

console.log(

    profile.getId()

);




// ======================================
// Example 5
// Independent Instances
// ======================================

const counter1 = createCounter();

const counter2 = createCounter();

counter1.increment();

counter1.increment();

counter2.increment();

console.log("\nExample 5");

console.log(

    counter1.getCount()

);

console.log(

    counter2.getCount()

);




// ======================================
// Example 6
// Controlled Update
// ======================================

function createEmployee(){

    let salary = 50000;

    return {

        setSalary(value){

            if(value > 0){

                salary = value;

            }

        },

        getSalary(){

            return salary;

        }

    };

}

const emp = createEmployee();

emp.setSalary(

    60000

);

console.log("\nExample 6");

console.log(

    emp.getSalary()

);




// ======================================
// Example 7
// Module Pattern
// ======================================

const calculator = (function(){

    let secret = "Calculator Module";

    return {

        add(a,b){

            return a+b;

        },

        getSecret(){

            return secret;

        }

    };

})();

console.log("\nExample 7");

console.log(

    calculator.add(10,20)

);

console.log(

    calculator.getSecret()

);




/*

==================================================

Expected Output

==================================================

Example 1

Naznin

12345

--------------------------------

Example 2

2

--------------------------------

Example 3

1200

--------------------------------

Example 4

101

--------------------------------

Example 5

2

1

--------------------------------

Example 6

60000

--------------------------------

Example 7

30

Calculator Module

==================================================

Closure Memory

createCounter()

↓

count = 0

↓

Return Methods

↓

Outer Function Finished

↓

count Still Exists

↓

Closure

==================================================

Interview Notes

✔ Closures can create private variables.

✔ Private data cannot be accessed directly.

✔ Encapsulation protects internal state.

✔ Each closure has its own memory.

✔ Commonly used before Private Fields.

✔ Module Pattern uses closures extensively.

==================================================

Interview Questions

Q1. What is Encapsulation?

Answer:

Encapsulation is the process of hiding internal
implementation details and exposing only the
required functionality.

------------------------------------------------

Q2. How do Closures provide Encapsulation?

Answer:

Closures allow functions to remember variables
from their outer scope, making those variables
private and inaccessible from outside.

------------------------------------------------

Q3. Why use Closure-based Encapsulation?

Answer:

To protect internal data and prevent accidental
modification from external code.

------------------------------------------------

Q4. What is the Module Pattern?

Answer:

The Module Pattern is a design pattern that uses
an IIFE and closures to create private data and
public methods.

==================================================

*/