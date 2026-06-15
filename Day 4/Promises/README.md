# Promises in JavaScript

## Overview

This module provides a comprehensive understanding of **Promises** in JavaScript. Promises are used to handle asynchronous operations in a clean and structured way, replacing deeply nested callbacks and making code more readable and maintainable.

This module covers Promise states, state transitions, chaining, error handling, and cleanup operations with practical examples.

---

# Topics Covered

* Introduction to Promises
* Promise States
* Internal State Transitions
* `then()`
* `catch()`
* `finally()`
* Promise Chaining
* Error Propagation
* Returning Values from `then()`
* Returning a Promise from `then()`

---

# Files Included

| File Name          | Description                                                                                                     |
| ------------------ | --------------------------------------------------------------------------------------------------------------- |
| `promise-state.js` | Explains Promise creation, internal states, state transitions, `then()`, `catch()`, and `finally()`.            |
| `promise-chain.js` | Demonstrates Promise chaining, returning values, returning Promises, error propagation, and cleanup operations. |

---

# Learning Objectives

After completing this module, you will be able to:

* Understand what a Promise is.
* Explain the three Promise states.
* Understand how Promise state transitions work.
* Use `then()` to handle successful operations.
* Use `catch()` to handle errors.
* Use `finally()` for cleanup tasks.
* Chain multiple asynchronous operations.
* Understand automatic error propagation in Promise chains.

---

# What is a Promise?

A Promise is a JavaScript object that represents the eventual completion or failure of an asynchronous operation.

Instead of immediately returning a result, a Promise returns an object whose value becomes available in the future.

---

# Promise States

A Promise has three possible states:

```text
Pending

↓

Fulfilled

OR

Rejected
```

## Pending

* Initial state
* Operation is still running

## Fulfilled

* Operation completed successfully
* `resolve()` is called

## Rejected

* Operation failed
* `reject()` is called

---

# Important Rule

A Promise can change its state only **once**.

```text
Pending

↓

Fulfilled
```

or

```text
Pending

↓

Rejected
```

Once settled, its state cannot change again.

---

# Promise Methods

## then()

Used to handle successful completion.

Example:

```javascript
Promise.resolve("Success")
.then(result => console.log(result));
```

---

## catch()

Used to handle errors.

Example:

```javascript
Promise.reject("Error")
.catch(error => console.log(error));
```

---

## finally()

Executed regardless of success or failure.

Example:

```javascript
Promise.resolve("Done")
.finally(() => {
    console.log("Cleanup");
});
```

Typical use cases:

* Hide loading indicators
* Close database connections
* Release resources
* Cleanup operations

---

# Promise Chaining

Promise chaining allows multiple asynchronous operations to execute sequentially.

Example:

```javascript
Promise.resolve(10)
.then(value => value * 2)
.then(value => value + 5)
.then(value => console.log(value));
```

Each `then()` returns a new Promise, making chaining possible.

---

# Error Propagation

If an error occurs anywhere in a Promise chain, execution skips the remaining `then()` blocks and moves directly to `catch()`.

Example:

```javascript
Promise.resolve()
.then(() => {
    throw new Error("Something went wrong");
})
.catch(error => {
    console.log(error.message);
});
```

---

# Returning a Promise

A `then()` callback can also return another Promise.

Example:

```javascript
Promise.resolve("JavaScript")
.then(value => {
    return Promise.resolve(value + " Promises");
})
.then(result => {
    console.log(result);
});
```

The next `then()` waits until the returned Promise is resolved.

---

# Advantages of Promises

* Cleaner than nested callbacks
* Easier error handling
* Supports chaining
* Improves code readability
* Forms the foundation of `async/await`

---

# Real-World Applications

Promises are widely used in:

* API requests
* Database operations
* File handling
* Authentication
* Network communication
* Asynchronous workflows

---

# Interview Questions Covered

* What is a Promise?
* What are the three states of a Promise?
* Can a Promise change its state multiple times?
* What is Promise chaining?
* What happens if an error occurs inside a `then()` block?
* What is the purpose of `catch()`?
* What is the purpose of `finally()`?
* Can a `then()` return another Promise?

---

# Conclusion

Promises are one of the core concepts of modern JavaScript. They simplify asynchronous programming, improve readability, and provide a reliable mechanism for handling success and failure scenarios. A solid understanding of Promises is essential for working with APIs, `async/await`, React, Node.js, and technical interviews.
