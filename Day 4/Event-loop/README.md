# Event Loop in JavaScript

## Overview

This module provides a deep understanding of the **JavaScript Event Loop**, one of the most important concepts in asynchronous programming. It explains how JavaScript executes synchronous and asynchronous code using the **Call Stack**, **Web APIs**, **Microtask Queue**, **Macrotask Queue**, and the **Event Loop**.

Understanding the Event Loop is essential for modern JavaScript development and technical interviews.

---

# Topics Covered

* JavaScript Runtime
* Call Stack
* Event Loop
* Web APIs
* Microtask Queue
* Macrotask Queue (Callback Queue)
* Execution Order
* `setTimeout()`
* `Promise`
* `queueMicrotask()`
* `async/await`
* Event Loop Execution Examples

---

# Files Included

| File Name                   | Description                                                                                                            |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `event-loop.js`             | Explains the architecture of the Event Loop, Call Stack, Web APIs, and asynchronous execution.                         |
| `microtask-vs-macrotask.js` | Explains the difference between the Microtask Queue and the Macrotask Queue with practical examples.                   |
| `event-loop-order.js`       | Demonstrates the execution order of synchronous code, promises, `queueMicrotask()`, `async/await`, and `setTimeout()`. |

---

# Learning Objectives

After completing this module, you will be able to:

* Understand why JavaScript is single-threaded.
* Explain the purpose of the Event Loop.
* Understand the role of the Call Stack.
* Explain how asynchronous operations are handled.
* Differentiate between the Microtask Queue and the Macrotask Queue.
* Predict the execution order of asynchronous JavaScript code.
* Answer common Event Loop interview questions.

---

# JavaScript Runtime Components

A typical JavaScript runtime consists of:

* Call Stack
* Web APIs
* Microtask Queue
* Macrotask Queue (Callback Queue)
* Event Loop

These components work together to execute asynchronous operations efficiently.

---

# Call Stack

The Call Stack is responsible for executing synchronous JavaScript code.

Characteristics:

* Follows the **LIFO (Last In, First Out)** principle.
* Executes one function at a time.
* Must become empty before queued asynchronous callbacks can run.

---

# Event Loop

The Event Loop continuously monitors the Call Stack.

When the Call Stack becomes empty, it checks:

1. Microtask Queue
2. Macrotask Queue

It then moves the appropriate callback into the Call Stack for execution.

---

# Microtask Queue

Examples of Microtasks:

* `Promise.then()`
* `Promise.catch()`
* `Promise.finally()`
* `queueMicrotask()`

Characteristics:

* Higher priority than the Macrotask Queue.
* Completely emptied before processing the next Macrotask.

---

# Macrotask Queue

Examples of Macrotasks:

* `setTimeout()`
* `setInterval()`
* UI Events
* Message Events

Characteristics:

* Executed only after the Call Stack is empty and all pending Microtasks have been processed.

---

# Execution Priority

```text id="2j5zvq"
Call Stack

↓

Microtask Queue

↓

Macrotask Queue
```

This priority order determines the execution sequence of asynchronous JavaScript code.

---

# Example

```javascript id="0jtzf7"
console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");
```

### Output

```text id="nvjlwm"
Start

End

Promise

Timer
```

The Promise callback executes before the timer because it belongs to the **Microtask Queue**.

---

# async/await and the Event Loop

`async/await` is built on top of Promises.

When `await` is encountered:

* The current async function pauses.
* The remaining part of the function is scheduled as a **Microtask**.
* Other synchronous code continues executing.

---

# Practical Applications

The concepts in this module are useful for:

* Fetch API
* API Calls
* React Applications
* Node.js Applications
* Asynchronous Programming
* Performance Optimization
* Technical Interviews

---

# Interview Questions Covered

* What is the Event Loop?
* Why is JavaScript single-threaded?
* What is the Call Stack?
* What is the difference between the Microtask Queue and the Macrotask Queue?
* Which executes first: `Promise.then()` or `setTimeout()`?
* How does `async/await` work internally?
* What is the execution order in the Event Loop?

---

# Key Takeaways

* JavaScript executes synchronous code using the Call Stack.
* The Event Loop enables asynchronous behavior.
* Microtasks have higher priority than Macrotasks.
* Promise callbacks execute before `setTimeout()` callbacks.
* Understanding the Event Loop is essential for writing efficient asynchronous JavaScript code and solving interview problems.
