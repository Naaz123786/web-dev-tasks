/*
=========================================================
Topic : Promise Chaining in JavaScript
=========================================================

THEORY

Promise Chaining means executing multiple asynchronous
operations one after another by connecting multiple
then() methods.

Instead of creating nested callbacks,

Promise

↓

then()

↓

then()

↓

then()

↓

catch()

↓

finally()

This makes the code cleaner and easier to maintain.

---------------------------------------------------------

How Promise Chaining Works

Promise

↓

Returns Value

↓

Next then()

↓

Returns Value

↓

Next then()

↓

Final Result

---------------------------------------------------------

If any error occurs,

Control immediately moves to

catch()

and skips the remaining then() blocks.

=========================================================
*/


// ======================================
// Example 1
// Basic Promise Chaining
// ======================================

Promise.resolve(10)

.then((value)=>{

    console.log("Step 1:",value);

    return value*2;

})

.then((value)=>{

    console.log("Step 2:",value);

    return value+5;

})

.then((value)=>{

    console.log("Step 3:",value);

});


// ======================================
// Example 2
// Returning another Promise
// ======================================

Promise.resolve("JavaScript")

.then((value)=>{

    return new Promise((resolve)=>{

        setTimeout(()=>{

            resolve(value+" Promises");

        },1000);

    });

})

.then((value)=>{

    console.log("\nExample 2");

    console.log(value);

});


// ======================================
// Example 3
// Error Propagation
// ======================================

Promise.resolve()

.then(()=>{

    console.log("\nExample 3");

    throw new Error("Something Went Wrong");

})

.then(()=>{

    console.log("This will not execute");

})

.catch((error)=>{

    console.log(error.message);

});


// ======================================
// Example 4
// catch() Recovery
// ======================================

Promise.reject("Network Error")

.catch((error)=>{

    console.log("\nExample 4");

    console.log(error);

    return "Default Data";

})

.then((value)=>{

    console.log(value);

});


// ======================================
// Example 5
// finally()
// ======================================

Promise.resolve("Task Completed")

.then((value)=>{

    console.log("\nExample 5");

    console.log(value);

})

.finally(()=>{

    console.log("Cleanup Completed");

});


/*

==================================================

Expected Output

==================================================

Step 1:
10

Step 2:
20

Step 3:
25

--------------------------------

Example 2

(after 1 second)

JavaScript Promises

--------------------------------

Example 3

Something Went Wrong

--------------------------------

Example 4

Network Error

Default Data

--------------------------------

Example 5

Task Completed

Cleanup Completed

==================================================

Interview Notes

✔ Promise chaining avoids Callback Hell.

✔ Every then() returns a new Promise.

✔ A then() can return:

- Value

or

- Another Promise

✔ Errors automatically propagate to catch().

✔ finally() executes whether the Promise
is fulfilled or rejected.

==================================================

Interview Questions

Q1. What is Promise Chaining?

Answer:

Promise Chaining is the process of connecting
multiple then() methods so that asynchronous
operations execute sequentially.

------------------------------------------------

Q2. What happens if a then() returns a value?

Answer:

That value becomes the input for the next then().

------------------------------------------------

Q3. What happens if an error occurs?

Answer:

The execution skips the remaining then() blocks
and directly moves to catch().

------------------------------------------------

Q4. What is the purpose of finally()?

Answer:

finally() always executes after the Promise
settles, regardless of whether it is fulfilled
or rejected. It is commonly used for cleanup
operations such as hiding loaders or closing
connections.

==================================================

*/