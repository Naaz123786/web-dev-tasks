/*
=========================================================
Topic : Async / Await in JavaScript
=========================================================

THEORY

Async/Await is syntactic sugar built on top of
Promises. It makes asynchronous code look and
behave like synchronous code, improving readability.

Introduced in ES2017.

---------------------------------------------------------

async Keyword

An async function ALWAYS returns a Promise.

Example

async function demo(){

return "Hello";

}

is internally similar to

function demo(){

return Promise.resolve("Hello");

}

---------------------------------------------------------

await Keyword

await can only be used inside an async function.

It pauses the execution of the current async
function until the Promise is settled.

IMPORTANT

await does NOT block JavaScript.

It only pauses that async function while the
JavaScript engine continues executing other code.

---------------------------------------------------------

Execution Flow

async function

↓

await Promise

↓

Pause current function

↓

Continue remaining synchronous code

↓

Promise resolves

↓

Resume async function

=========================================================
*/


// ======================================
// Example 1
// Basic async function
// ======================================

async function hello(){

    return "Hello JavaScript";

}

hello().then((result)=>{

    console.log("Example 1");

    console.log(result);

});


// ======================================
// Example 2
// await with Promise
// ======================================

async function getMessage(){

    const message = await Promise.resolve(
        "Learning Async/Await"
    );

    console.log("\nExample 2");

    console.log(message);

}

getMessage();


// ======================================
// Example 3
// await with setTimeout
// ======================================

function delay(ms){

    return new Promise((resolve)=>{

        setTimeout(resolve,ms);

    });

}

async function timerExample(){

    console.log("\nExample 3");

    console.log("Waiting...");

    await delay(2000);

    console.log("Finished");

}

timerExample();


// ======================================
// Example 4
// await does NOT block execution
// ======================================

async function demo(){

    console.log("\nExample 4");

    console.log("Inside Async");

    await Promise.resolve();

    console.log("After Await");

}

console.log("Before");

demo();

console.log("After");


/*
Expected Output

Before

Example 4

Inside Async

After

After Await
*/


// ======================================
// Example 5
// Multiple await statements
// ======================================

async function numbers(){

    console.log("\nExample 5");

    const a = await Promise.resolve(10);

    console.log(a);

    const b = await Promise.resolve(20);

    console.log(b);

    const c = await Promise.resolve(30);

    console.log(c);

}

numbers();


// ======================================
// Example 6
// Returning value
// ======================================

async function add(){

    return 100;

}

add().then((value)=>{

    console.log("\nExample 6");

    console.log(value);

});


// ======================================
// Example 7
// Error Handling
// ======================================

async function errorExample(){

    try{

        throw new Error("Server Error");

    }

    catch(error){

        console.log("\nExample 7");

        console.log(error.message);

    }

}

errorExample();



/*

==================================================

Expected Output

==================================================

Example 1

Hello JavaScript

--------------------------------

Example 2

Learning Async/Await

--------------------------------

Example 3

Waiting...

(after 2 seconds)

Finished

--------------------------------

Example 4

Before

Example 4

Inside Async

After

After Await

--------------------------------

Example 5

10

20

30

--------------------------------

Example 6

100

--------------------------------

Example 7

Server Error

==================================================

Interview Notes

✔ async function always returns a Promise.

✔ await can only be used inside async functions.

✔ await pauses only the current async function.

✔ JavaScript continues executing other code.

✔ async/await is built on top of Promises.

✔ try...catch is commonly used for error handling.

==================================================

Interview Questions

Q1. What does async do?

Answer:

The async keyword makes a function return a
Promise automatically, even if it returns a
normal value.

------------------------------------------------

Q2. What does await do?

Answer:

await pauses the execution of the current async
function until the Promise is fulfilled or rejected.

------------------------------------------------

Q3. Does await block JavaScript execution?

Answer:

No.

It pauses only the current async function.
The JavaScript engine continues executing
remaining synchronous code.

------------------------------------------------

Q4. Can await be used outside an async function?

Answer:

No.

It can only be used inside an async function
(except top-level await in ES modules).

==================================================

*/