/*
=========================================================
Topic : Event Loop in JavaScript
=========================================================

THEORY

JavaScript is a Single-Threaded language.

It can execute only ONE operation at a time.

So the question is,

How can JavaScript perform asynchronous tasks like

✔ setTimeout()

✔ Fetch API

✔ Promise

✔ Event Listeners

The answer is:

Event Loop

---------------------------------------------------------

JavaScript Runtime consists of

1. Call Stack

2. Web APIs

3. Callback Queue (Macrotask Queue)

4. Microtask Queue

5. Event Loop

---------------------------------------------------------

Architecture

                 +------------------+
                 |     Call Stack   |
                 +------------------+
                          ↑
                          |
                  Executes Code
                          |
                          ↓
+------------+      +----------------+
|  Web APIs  | ---> | Callback Queue |
+------------+      +----------------+
                          ↑
                          |
                  +----------------+
                  | Microtask Queue|
                  +----------------+
                          ↑
                          |
                    +-------------+
                    | Event Loop  |
                    +-------------+

---------------------------------------------------------

How Event Loop Works

Step 1

Global code enters Call Stack.

↓

Step 2

If synchronous,

execute immediately.

↓

Step 3

If asynchronous,

send it to Web APIs.

↓

Step 4

When completed,

callback moves to

Callback Queue

or

Microtask Queue.

↓

Step 5

Event Loop checks

whether Call Stack is empty.

↓

Step 6

If empty,

it pushes queued tasks

into Call Stack.

---------------------------------------------------------

Important Rule

Call Stack

↓

Microtask Queue

↓

Macrotask Queue

Microtasks ALWAYS execute before Macrotasks.

=========================================================
*/


// ======================================
// Example 1
// Synchronous Execution
// ======================================

console.log("Start");

console.log("Learning JavaScript");

console.log("End");


// ======================================
// Example 2
// setTimeout()
// ======================================

console.log("\nExample 2");

console.log("Start");

setTimeout(function(){

    console.log("setTimeout Callback");

},0);

console.log("End");


// ======================================
// Example 3
// Promise
// ======================================

console.log("\nExample 3");

console.log("Start");

Promise.resolve()

.then(function(){

    console.log("Promise Executed");

});

console.log("End");


// ======================================
// Example 4
// Promise + setTimeout
// ======================================

console.log("\nExample 4");

console.log("Start");

setTimeout(function(){

    console.log("Timer");

},0);

Promise.resolve()

.then(function(){

    console.log("Promise");

});

console.log("End");


// ======================================
// Example 5
// Multiple Timers
// ======================================

console.log("\nExample 5");

setTimeout(function(){

console.log("First Timer");

},100);

setTimeout(function(){

console.log("Second Timer");

},0);

console.log("Synchronous Code");


/*

==================================================

Expected Output

==================================================

Example 1

Start

Learning JavaScript

End

--------------------------------

Example 2

Start

End

setTimeout Callback

--------------------------------

Example 3

Start

End

Promise Executed

--------------------------------

Example 4

Start

End

Promise

Timer

--------------------------------

Example 5

Synchronous Code

Second Timer

First Timer

==================================================

Explanation

Example 2

console.log("Start")

↓

Call Stack

↓

setTimeout()

↓

Moves to Web API

↓

console.log("End")

↓

Call Stack Empty

↓

Event Loop

↓

Callback Queue

↓

setTimeout Callback

--------------------------------

Example 4

console.log("Start")

↓

setTimeout()

↓

Web API

↓

Promise

↓

Microtask Queue

↓

console.log("End")

↓

Call Stack Empty

↓

Microtask Queue Executes

↓

Promise

↓

Macrotask Queue Executes

↓

Timer

==================================================

Interview Notes

✔ JavaScript is Single Threaded.

✔ Event Loop manages asynchronous execution.

✔ Event Loop checks whether
the Call Stack is empty.

✔ Promises go to the Microtask Queue.

✔ setTimeout goes to the Macrotask Queue.

✔ Microtasks always execute before Macrotasks.

==================================================

Interview Questions

Q1. What is the Event Loop?

Answer:

The Event Loop is a mechanism that continuously
checks whether the Call Stack is empty and moves
tasks from the queues into the Call Stack for
execution.

------------------------------------------------

Q2. Why is the Event Loop needed?

Answer:

Because JavaScript is single-threaded and cannot
execute multiple tasks simultaneously.
The Event Loop enables asynchronous behavior.

------------------------------------------------

Q3. Which executes first?

Promise.then()

or

setTimeout()

Answer:

Promise.then()

because it is placed in the Microtask Queue,
which has higher priority than the Macrotask Queue.

==================================================

*/