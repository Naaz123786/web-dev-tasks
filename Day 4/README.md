# Day 4 – Advanced Asynchronous JavaScript

## Overview

Day 4 focuses on one of the most important topics in JavaScript: **Asynchronous Programming**. This module provides a deep understanding of the **Event Loop**, **Microtask Queue**, **Macrotask Queue**, **Promises**, **Async/Await**, and the **Fetch API**.

It also includes practical implementations such as **parallel vs serial execution**, **event loop execution order**, and a **custom Fetch wrapper with retry logic**.

These concepts are fundamental for modern JavaScript development, React, Next.js, Node.js, and technical interviews.

---

# Topics Covered

## Event Loop

- JavaScript Runtime
- Call Stack
- Web APIs
- Event Loop
- Microtask Queue
- Macrotask Queue
- Event Loop Execution Order

---

## Promises

- Introduction to Promises
- Promise States
- Internal State Transitions
- Promise Chaining
- Error Handling
- finally()
- Error Propagation

---

## Async/Await

- async Functions
- await Keyword
- Internal Working
- Error Handling
- Serial Execution
- Parallel Execution
- Promise.all()
- Promise.allSettled()
- Promise.race()

---

## Fetch API

- Fetch API Pipeline
- GET Request
- POST Request
- Response Object
- response.json()
- Error Propagation
- Retry Logic
- Fetch Wrapper Utility

---

# Folder Structure

```text
Day-4/
│
├── Event-Loop/
│      ├── event-loop.js
│      ├── microtask-vs-macrotask.js
│      ├── event-loop-order.js
│      └── README.md
│
├── Promises/
│      ├── promise-state.js
│      ├── promise-chain.js
│      └── README.md
│
├── Async-Await/
│      ├── async-await.js
│      ├── parallel-vs-serial.js
│      └── README.md
│
├── Fetch-API/
│      ├── fetch-pipeline.js
│      ├── fetch-retry-wrapper.js
│      └── README.md
│
└── README.md
```

---

# Hands-on Tasks Completed

## 1. Fetch Wrapper with Retry Logic

Implemented a reusable Fetch utility that:

- Automatically retries failed requests
- Supports configurable retry attempts
- Supports configurable delay
- Handles HTTP errors
- Uses async/await

---

## 2. Parallel vs Serial Execution

Implemented examples demonstrating:

- Serial execution using multiple await statements
- Parallel execution using Promise.all()
- Promise.allSettled()
- Promise.race()

Performance differences between serial and parallel execution were analyzed.

---

## 3. Event Loop Execution Order

Implemented examples using:

- setTimeout()
- Promise.then()
- queueMicrotask()
- async/await

Execution order was analyzed step by step.

---

# Learning Objectives

After completing Day 4, you will be able to:

- Explain the JavaScript Event Loop.
- Understand asynchronous execution.
- Differentiate between Microtask Queue and Macrotask Queue.
- Understand Promise state transitions.
- Build Promise chains.
- Use async/await effectively.
- Execute asynchronous tasks in serial and parallel.
- Use the Fetch API for HTTP requests.
- Handle API errors properly.
- Implement retry mechanisms for network requests.

---

# JavaScript Runtime Architecture

```text
Application

↓

Call Stack

↓

Web APIs

↓

Microtask Queue

↓

Macrotask Queue

↓

Event Loop

↓

Call Stack
```

---

# Event Loop Priority

```text
Call Stack

↓

Microtask Queue

↓

Macrotask Queue
```

Examples of Microtasks:

- Promise.then()
- Promise.catch()
- Promise.finally()
- queueMicrotask()

Examples of Macrotasks:

- setTimeout()
- setInterval()
- UI Events

---

# Promise State Transition

```text
Pending

↓

Fulfilled

OR

Rejected
```

A Promise can change its state only once.

---

# Async/Await Execution

```text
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

```text
Task A

↓

Task B

↓

Task C
```

Total Time:

```
Task A + Task B + Task C
```

Suitable when tasks depend on previous tasks.

---

# Parallel Execution

```text
Task A

↓

Task B

↓

Task C

↓

Complete Together
```

Total Time:

```
Maximum(Task A, Task B, Task C)
```

Suitable for independent tasks.

---

# Fetch API Pipeline

```text
Client

↓

fetch()

↓

Server

↓

Response

↓

response.json()

↓

JavaScript Object

↓

Application
```

---

# Retry Logic Flow

```text
Request

↓

Success?

↓

Yes

↓

Return Data

--------------------

No

↓

Retry

↓

Success?

↓

Yes

↓

Return Data

--------------------

No

↓

Retry Again

↓

Maximum Retry Limit

↓

Throw Error
```

---

# Checkpoint

## What is Microtask Starvation?

Microtask Starvation occurs when the Microtask Queue continuously receives new tasks, preventing the Event Loop from executing Macrotasks.

Example:

```javascript
function run() {

    Promise.resolve().then(run);

}

run();
```

Here, new Microtasks keep getting added, so callbacks like `setTimeout()` may never get a chance to execute.

### Why is it dangerous?

- Blocks Macrotasks
- Delays timers
- Delays UI updates
- Can reduce application responsiveness

---

# Interview Questions Covered

- What is the Event Loop?
- What is the Call Stack?
- What is the difference between Microtask Queue and Macrotask Queue?
- Why does Promise execute before setTimeout()?
- What are the three Promise states?
- What is Promise Chaining?
- What is async/await?
- Does await block JavaScript execution?
- What is the difference between serial and parallel execution?
- What does fetch() return?
- Does fetch() reject on a 404 response?
- What is response.ok?
- What is Retry Logic?
- What is Microtask Starvation?

---

# Technologies Used

- JavaScript (ES6+)
- Promises
- Async/Await
- Fetch API
- Event Loop Concepts

---

# Conclusion

Day 4 provides a strong foundation in asynchronous JavaScript programming. By mastering the Event Loop, Promises, Async/Await, Fetch API, execution order, and retry mechanisms, developers can build scalable, efficient, and production-ready applications while preparing for advanced JavaScript interviews.