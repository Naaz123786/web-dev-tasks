/*
=========================================================
Topic : Understanding Event Loop Execution Order
=========================================================

THEORY

One of the most common JavaScript interview topics is
predicting the output of asynchronous code.

JavaScript follows this execution order:

1. Execute Synchronous Code

↓

2. Execute all Microtasks

↓

3. Execute one Macrotask

↓

4. Again execute all newly created Microtasks

↓

5. Continue until queues are empty

---------------------------------------------------------

Priority Order

Highest Priority

Call Stack

↓

Microtask Queue

(Promise.then(), queueMicrotask(), async continuation)

↓

Macrotask Queue

(setTimeout(), setInterval())

---------------------------------------------------------

Remember

✔ Synchronous code always executes first.

✔ Microtasks always execute before Macrotasks.

✔ After every Macrotask, JavaScript checks the
Microtask Queue again before moving to the next
Macrotask.

=========================================================
*/


// ======================================
// Example 1
// Synchronous + Promise + Timer
// ======================================

console.log("Example 1");

console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");


/*
Expected Output

Example 1

Start
End
Promise
Timer
*/


// ======================================
// Example 2
// Multiple Promises
// ======================================

console.log("\nExample 2");

Promise.resolve().then(() => {
    console.log("Promise 1");
});

Promise.resolve().then(() => {
    console.log("Promise 2");
});

console.log("Synchronous");


/*
Expected Output

Example 2

Synchronous
Promise 1
Promise 2
*/


// ======================================
// Example 3
// queueMicrotask()
// ======================================

console.log("\nExample 3");

console.log("Start");

queueMicrotask(() => {
    console.log("Microtask");
});

setTimeout(() => {
    console.log("Macrotask");
}, 0);

console.log("End");


/*
Expected Output

Example 3

Start
End
Microtask
Macrotask
*/


// ======================================
// Example 4
// async / await
// ======================================

console.log("\nExample 4");

async function demo(){

    console.log("Inside async");

    await Promise.resolve();

    console.log("After await");

}

console.log("Before");

demo();

console.log("After");


/*
Expected Output

Example 4

Before
Inside async
After
After await
*/


// ======================================
// Example 5
// Promise inside setTimeout
// ======================================

console.log("\nExample 5");

setTimeout(() => {

    console.log("Timer Start");

    Promise.resolve().then(() => {

        console.log("Promise Inside Timer");

    });

    console.log("Timer End");

},0);

console.log("Finished");


/*
Expected Output

Example 5

Finished

Timer Start

Timer End

Promise Inside Timer
*/


// ======================================
// Example 6
// Complex Event Loop Example
// ======================================

console.log("\nExample 6");

console.log("1");

setTimeout(() => {
    console.log("2");
},0);

Promise.resolve().then(() => {
    console.log("3");
});

queueMicrotask(() => {
    console.log("4");
});

console.log("5");


/*
Step by Step

Call Stack

↓

1

↓

setTimeout → Web API

↓

Promise → Microtask Queue

↓

queueMicrotask → Microtask Queue

↓

5

↓

Call Stack Empty

↓

Microtask Queue

3

↓

4

↓

Macrotask Queue

2

Final Output

1
5
3
4
2

*/


// ======================================
// Example 7
// Parallel Async Tasks
// ======================================

async function task(name){

    console.log(name,"Started");

    await Promise.resolve();

    console.log(name,"Completed");

}

task("Task A");

task("Task B");


/*
Expected Output

Task A Started

Task B Started

Task A Completed

Task B Completed

*/


/*

==================================================

Interview Notes

✔ JavaScript executes synchronous code first.

✔ Promise callbacks are Microtasks.

✔ queueMicrotask() also creates Microtasks.

✔ setTimeout() callbacks are Macrotasks.

✔ async/await internally uses Promises.

✔ After every Macrotask, JavaScript executes
all pending Microtasks before moving to the
next Macrotask.

==================================================

Interview Questions

Q1. Which executes first?

Promise.then()

or

setTimeout()

Answer:

Promise.then()

because it belongs to the Microtask Queue.

------------------------------------------------

Q2. Does await block JavaScript?

Answer:

No.

await pauses only the current async function.
The JavaScript engine continues executing the
remaining synchronous code.

------------------------------------------------

Q3. Why does

async function(){

await Promise.resolve();

}

execute code after await later?

Answer:

Because the remaining part of the async function
is scheduled as a Microtask and executes after
the current synchronous execution finishes.

------------------------------------------------

Q4. Explain the Event Loop execution order.

Answer:

Execution Order

1. Call Stack

↓

2. Microtask Queue

↓

3. Macrotask Queue

JavaScript always clears the Microtask Queue
before processing the next Macrotask.

==================================================

*/