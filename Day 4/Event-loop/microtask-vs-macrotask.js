/*
=========================================================
Topic : Microtask Queue vs Macrotask Queue
=========================================================

THEORY

When JavaScript executes asynchronous code,
the callbacks are placed into different queues.

Mainly there are two queues:

1. Microtask Queue

2. Macrotask Queue (Callback Queue)

---------------------------------------------------------

Microtask Queue

Contains

✔ Promise.then()

✔ Promise.catch()

✔ Promise.finally()

✔ queueMicrotask()

✔ MutationObserver

Priority

★★★★★ (Highest)

---------------------------------------------------------

Macrotask Queue

Contains

✔ setTimeout()

✔ setInterval()

✔ setImmediate() (Node.js)

✔ UI Events

✔ Message Events

Priority

★★☆☆☆

---------------------------------------------------------

Execution Order

Call Stack

↓

Microtask Queue

↓

Macrotask Queue

JavaScript ALWAYS empties the entire Microtask
Queue before executing the next Macrotask.

---------------------------------------------------------

Example

console.log("Start");

setTimeout(()=>{

console.log("Timer");

},0);

Promise.resolve().then(()=>{

console.log("Promise");

});

console.log("End");

Output

Start

End

Promise

Timer

because Promise belongs to the Microtask Queue.

=========================================================
*/


// ======================================
// Example 1
// Promise vs setTimeout
// ======================================

console.log("Example 1");

console.log("Start");

setTimeout(function(){

    console.log("setTimeout");

},0);

Promise.resolve().then(function(){

    console.log("Promise");

});

console.log("End");


// ======================================
// Example 2
// Multiple Promises
// ======================================

console.log("\nExample 2");

Promise.resolve().then(function(){

    console.log("Promise 1");

});

Promise.resolve().then(function(){

    console.log("Promise 2");

});

setTimeout(function(){

    console.log("Timer");

},0);


// ======================================
// Example 3
// queueMicrotask()
// ======================================

console.log("\nExample 3");

console.log("Start");

queueMicrotask(function(){

    console.log("queueMicrotask");

});

setTimeout(function(){

    console.log("Timer");

},0);

console.log("End");


// ======================================
// Example 4
// Multiple Timers
// ======================================

console.log("\nExample 4");

setTimeout(function(){

    console.log("Timer 1");

},0);

setTimeout(function(){

    console.log("Timer 2");

},0);

Promise.resolve().then(function(){

    console.log("Promise");

});


// ======================================
// Example 5
// Microtask inside Macrotask
// ======================================

console.log("\nExample 5");

setTimeout(function(){

    console.log("Timer");

    Promise.resolve().then(function(){

        console.log("Promise inside Timer");

    });

},0);

console.log("Finished");


/*

==================================================

Expected Output

==================================================

Example 1

Start

End

Promise

setTimeout

--------------------------------

Example 2

Promise 1

Promise 2

Timer

--------------------------------

Example 3

Start

End

queueMicrotask

Timer

--------------------------------

Example 4

Promise

Timer 1

Timer 2

--------------------------------

Example 5

Finished

Timer

Promise inside Timer

==================================================

Execution Priority

1️⃣ Call Stack

↓

2️⃣ Microtask Queue

↓

3️⃣ Macrotask Queue

==================================================

Microtask Queue

✔ Promise.then()

✔ Promise.catch()

✔ Promise.finally()

✔ queueMicrotask()

==================================================

Macrotask Queue

✔ setTimeout()

✔ setInterval()

✔ UI Events

✔ Message Events

==================================================

Interview Notes

✔ Microtasks have higher priority than
Macrotasks.

✔ JavaScript empties the entire Microtask
Queue before processing the next Macrotask.

✔ Promise callbacks are Microtasks.

✔ setTimeout callbacks are Macrotasks.

✔ queueMicrotask() behaves like a Promise
callback in scheduling priority.

==================================================

Interview Questions

Q1. What is the difference between
Microtask Queue and Macrotask Queue?

Answer:

Microtask Queue has higher priority and is
executed immediately after the Call Stack
becomes empty.

Macrotask Queue executes only after all
Microtasks have finished.

------------------------------------------------

Q2. Which executes first?

Promise.then()

or

setTimeout()

Answer:

Promise.then()

because it belongs to the Microtask Queue.

------------------------------------------------

Q3. What is queueMicrotask()?

Answer:

queueMicrotask() schedules a function into
the Microtask Queue, so it executes before
Macrotasks such as setTimeout().

------------------------------------------------

Q4. Why is understanding these queues important?

Answer:

Because they determine the execution order
of asynchronous JavaScript code and are
frequently asked in interviews.

==================================================

*/