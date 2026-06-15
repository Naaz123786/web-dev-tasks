# Async/Await in JavaScript

## Overview

This module provides a comprehensive understanding of **Async/Await** in JavaScript. Async/Await is built on top of **Promises** and provides a cleaner and more readable way to write asynchronous code. It simplifies complex Promise chains and makes asynchronous programming easier to understand and maintain.

This module also demonstrates **serial execution**, **parallel execution**, and commonly used Promise utilities such as `Promise.all()`, `Promise.allSettled()`, and `Promise.race()`.

---

# Topics Covered

* Introduction to Async/Await
* `async` Functions
* `await` Keyword
* Internal Working of Async/Await
* Serial Execution
* Parallel Execution
* `Promise.all()`
* `Promise.allSettled()`
* `Promise.race()`
* Error Handling with `try...catch`

---

# Files Included

| File Name               | Description                                                                                                       |
| ----------------------- | ----------------------------------------------------------------------------------------------------------------- |
| `async-await.js`        | Explains the `async` and `await` keywords, execution flow, and error handling with practical examples.            |
| `parallel-vs-serial.js` | Demonstrates serial execution, parallel execution, `Promise.all()`, `Promise.allSettled()`, and `Promise.race()`. |

---

# Learning Objectives

After completing this module, you will be able to:

* Understand what `async` and `await` are.
* Explain how Async/Await is built on top of Promises.
* Use `await` to write readable asynchronous code.
* Handle errors using `try...catch`.
* Differentiate between serial and parallel execution.
* Use `Promise.all()` for concurrent tasks.
* Understand the behavior of `Promise.allSettled()` and `Promise.race()`.

---

# What is an Async Function?

An **async function** always returns a **Promise**.

Example:

```javascript id="zwcxii"
async function hello() {
    return "Hello";
}
```

Internally, it behaves similarly to:

```javascript id="m90dqr"
function hello() {
    return Promise.resolve("Hello");
}
```

---

# What is `await`?

The `await` keyword pauses the execution of the **current async function** until the Promise is resolved or rejected.

Example:

```javascript id="8l34s0"
async function demo() {
    const data = await Promise.resolve("JavaScript");
    console.log(data);
}
```

### Important

* `await` does **not** block the entire JavaScript engine.
* It pauses only the current async function.
* Other synchronous code continues executing.

---

# Execution Flow

```text id="7z0gzh"
async function

↓

await Promise

↓

Current async function pauses

↓

Other synchronous code executes

↓

Promise resolves

↓

Async function resumes
```

---

# Serial Execution

In serial execution, tasks are executed one after another.

```text id="iq1jeh"
Task A

↓

Task B

↓

Task C
```

### Characteristics

* Simple to understand.
* Useful when each task depends on the previous one.
* Total execution time is approximately the sum of all task durations.

---

# Parallel Execution

In parallel execution, independent tasks are started simultaneously.

```text id="c4mqqg"
Task A

↓

Task B

↓

Task C

↓

Complete together
```

### Characteristics

* Faster for independent operations.
* Commonly implemented using `Promise.all()`.

---

# Promise Utilities

## Promise.all()

Runs multiple Promises in parallel and resolves when **all** succeed.

Example:

```javascript id="08fuxv"
await Promise.all([
    promise1,
    promise2,
    promise3
]);
```

If any Promise rejects, the entire operation rejects immediately.

---

## Promise.allSettled()

Waits until **all Promises finish**, regardless of success or failure.

Returns the status of each Promise.

Example:

```javascript id="dk1vq2"
await Promise.allSettled([
    promise1,
    promise2
]);
```

---

## Promise.race()

Returns the result of the **first Promise that settles** (fulfilled or rejected).

Example:

```javascript id="6zt22m"
await Promise.race([
    promise1,
    promise2
]);
```

---

# Error Handling

Errors inside async functions are typically handled using `try...catch`.

Example:

```javascript id="ihlg7g"
async function fetchData() {
    try {
        const data = await Promise.resolve("Success");
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}
```

---

# Practical Applications

Async/Await is widely used in:

* Fetch API
* REST APIs
* Database Operations
* Authentication Systems
* File Handling
* React Applications
* Node.js Applications

---

# Interview Questions Covered

* What is an async function?
* Does an async function always return a Promise?
* What does `await` do?
* Does `await` block JavaScript execution?
* What is the difference between serial and parallel execution?
* When should `Promise.all()` be used?
* What is the difference between `Promise.all()` and `Promise.allSettled()`?
* What is `Promise.race()`?
* How are errors handled in async functions?

---

# Conclusion

Async/Await provides a modern and readable approach to asynchronous programming in JavaScript. By understanding how it works internally and when to use serial or parallel execution, developers can build efficient, maintainable, and scalable applications. Mastering Async/Await is essential for working with APIs, React, Node.js, and modern JavaScript development.
