# JavaScript Deep Dive - Day 1 Assignment

## Overview

This repository contains my **Day 1 JavaScript Deep Dive Assignment**, covering core JavaScript concepts such as the JavaScript Engine, Execution Context, Memory Model, Hoisting, Scope, and Lexical Environment. It also includes practical coding exercises and debugging examples.

---

## Topics Covered

* JavaScript Engine Architecture
* V8 Internals
* Compilation Pipeline
* Hidden Classes
* Execution Context
* Call Stack
* Memory Model (Stack vs Heap)
* Garbage Collection Basics
* Primitive vs Reference Types
* Pass-by-Sharing
* Hoisting (`var`, `let`, `const`)
* Strict Mode
* Scope
* Lexical Environment

---

## Hands-on Tasks Completed

### 1. Hoisting Examples

* Implemented **10 different examples** demonstrating the behavior of:

  * `var`
  * `let`
  * `const`
  * Function declarations
  * Function expressions

### 2. Memory Visualization

* Created examples explaining:

  * Stack memory
  * Heap memory
  * Object references
  * Primitive value copying
  * Reference sharing

### 3. Execution Context Debugging

* Used `console.trace()` to understand:

  * Function calls
  * Call stack transitions
  * Execution flow

---

## Checkpoint Answers

### How does V8 optimize repeated function calls?

* JavaScript code is parsed into an Abstract Syntax Tree (AST).
* The Ignition interpreter converts the code into bytecode.
* Frequently executed ("hot") functions are identified.
* TurboFan optimizes these functions by generating optimized machine code.
* This optimization improves execution speed for repeated function calls.

---

### Difference Between Lexical Scope and Dynamic Scope

| Lexical Scope                        | Dynamic Scope                         |
| ------------------------------------ | ------------------------------------- |
| Based on where a function is defined | Based on where a function is called   |
| Determined at development time       | Determined at runtime                 |
| JavaScript uses lexical scope        | JavaScript does not use dynamic scope |
| Predictable and consistent           | Depends on the calling context        |

---

## Project Structure

```text
javascript-day1/
│
├── README.md
├── 01-hoisting-examples
├── 02-memory-visualization
├── 03-execution-context

```

---

## Technologies Used

* JavaScript (ES6+)
* Node.js / Browser Console
* Git
* GitHub

---

## Learning Outcome

Through this assignment, I gained a deeper understanding of:

* How JavaScript executes code internally
* Memory allocation and object references
* Hoisting behavior
* Execution Context and Call Stack
* Scope and Lexical Environment
* V8 engine optimization techniques

---

## Author

**Naznin Akhtar**

JavaScript Deep Dive Learning Journey 🚀
