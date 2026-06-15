/*
=========================================================
Topic : Promise & Internal State Transitions
=========================================================

THEORY

A Promise is an object that represents the eventual
completion or failure of an asynchronous operation.

Before Promises, asynchronous code was mainly handled
using callbacks, which often resulted in Callback Hell.

Promises provide a cleaner and more maintainable way
to write asynchronous code.

---------------------------------------------------------

Promise States

A Promise has three states:

1. Pending

↓

2. Fulfilled

OR

3. Rejected

---------------------------------------------------------

Pending

The operation has started but is not yet completed.

Example

Fetching data from server...

Status

Pending

---------------------------------------------------------

Fulfilled

The operation completed successfully.

resolve(value)

↓

Promise becomes Fulfilled.

---------------------------------------------------------

Rejected

The operation failed.

reject(error)

↓

Promise becomes Rejected.

---------------------------------------------------------

Important Rule

A Promise can change its state ONLY ONCE.

Pending

↓

Fulfilled

OR

Pending

↓

Rejected

Once fulfilled or rejected,

its state can never change again.

=========================================================
*/


// ======================================
// Example 1
// Simple Resolved Promise
// ======================================

const promise1 = new Promise((resolve,reject)=>{

    resolve("Data Loaded Successfully");

});

promise1.then((result)=>{

    console.log("Example 1");

    console.log(result);

});


// ======================================
// Example 2
// Rejected Promise
// ======================================

const promise2 = new Promise((resolve,reject)=>{

    reject("Network Error");

});

promise2

.catch((error)=>{

    console.log("\nExample 2");

    console.log(error);

});


// ======================================
// Example 3
// Pending -> Fulfilled
// ======================================

const promise3 = new Promise((resolve)=>{

    setTimeout(()=>{

        resolve("Data Received");

    },2000);

});

promise3.then((result)=>{

    console.log("\nExample 3");

    console.log(result);

});


// ======================================
// Example 4
// State Cannot Change Again
// ======================================

const promise4 = new Promise((resolve,reject)=>{

    resolve("Success");

    reject("Failure");

});

promise4

.then((value)=>{

    console.log("\nExample 4");

    console.log(value);

})

.catch((error)=>{

    console.log(error);

});


/*
Only "Success" will be printed because
a Promise settles only once.
*/


// ======================================
// Example 5
// Chaining then()
// ======================================

Promise.resolve(10)

.then((value)=>{

    return value*2;

})

.then((value)=>{

    return value+5;

})

.then((value)=>{

    console.log("\nExample 5");

    console.log(value);

});


// ======================================
// Example 6
// catch()
// ======================================

Promise.reject("Server Down")

.catch((error)=>{

    console.log("\nExample 6");

    console.log(error);

});


// ======================================
// Example 7
// finally()
// ======================================

Promise.resolve("Completed")

.then((value)=>{

    console.log("\nExample 7");

    console.log(value);

})

.finally(()=>{

    console.log("Cleanup Finished");

});



/*

==================================================

Expected Output

==================================================

Example 1

Data Loaded Successfully

--------------------------------

Example 2

Network Error

--------------------------------

Example 3

(after 2 seconds)

Data Received

--------------------------------

Example 4

Success

--------------------------------

Example 5

25

--------------------------------

Example 6

Server Down

--------------------------------

Example 7

Completed

Cleanup Finished

==================================================

Promise State Transition

Pending

↓

Fulfilled

OR

Pending

↓

Rejected

State cannot change again.

==================================================

Interview Notes

✔ Promise represents an asynchronous operation.

✔ Promise has three states:

- Pending

- Fulfilled

- Rejected

✔ A Promise settles only once.

✔ then() handles success.

✔ catch() handles errors.

✔ finally() executes regardless of success or failure.

==================================================

Interview Questions

Q1. What is a Promise?

Answer:

A Promise is an object that represents the
eventual success or failure of an asynchronous
operation.

------------------------------------------------

Q2. What are the three states of a Promise?

Answer:

Pending

↓

Fulfilled

OR

Rejected

------------------------------------------------

Q3. Can a Promise change its state multiple times?

Answer:

No.

Once a Promise becomes Fulfilled or Rejected,
its state becomes immutable and cannot change again.

------------------------------------------------

Q4. What is the purpose of finally()?

Answer:

finally() executes after a Promise settles,
whether it is fulfilled or rejected. It is
commonly used for cleanup operations.

==================================================

*/