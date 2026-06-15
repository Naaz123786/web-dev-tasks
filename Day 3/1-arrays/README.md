# Arrays in JavaScript

## Overview

This module provides a deep understanding of **JavaScript Arrays**, their internal working, time complexity, and commonly used methods. It also includes custom implementations of important array methods and practical examples for interview preparation.

---

# Topics Covered

* Internal Structure of Arrays
* Amortized Time Complexity
* Sparse Arrays
* Custom `map()` Implementation
* Custom `filter()` Implementation
* Custom `reduce()` Implementation
* Using `reduce()` to Compute Nested Structures

---

# Files Included

| File Name               | Description                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------ |
| `internal-structure.js` | Explains how arrays work internally and how elements are stored.                                 |
| `amortized-time.js`     | Demonstrates why `push()` has Amortized **O(1)** complexity.                                     |
| `sparse-array.js`       | Explains sparse arrays, empty slots, and length calculation.                                     |
| `custom-map.js`         | Implements the `map()` method from scratch with examples.                                        |
| `custom-filter.js`      | Implements the `filter()` method from scratch with examples.                                     |
| `custom-reduce.js`      | Implements the `reduce()` method from scratch and demonstrates its usage.                        |
| `nested-reduce-task.js` | Uses `reduce()` to solve nested data structure problems such as frequency counting and grouping. |

---

# Learning Objectives

After completing this module, you will be able to:

* Understand how JavaScript arrays are represented internally.
* Explain the concept of **Amortized Time Complexity**.
* Identify and work with **Sparse Arrays**.
* Build your own implementations of `map()`, `filter()`, and `reduce()`.
* Use `reduce()` for real-world data transformation problems.
* Analyze the time complexity of common array operations.

---

# Time Complexity of Common Array Operations

| Operation          | Complexity         |
| ------------------ | ------------------ |
| Access by Index    | **O(1)**           |
| `push()`           | **Amortized O(1)** |
| `pop()`            | **O(1)**           |
| `shift()`          | **O(n)**           |
| `unshift()`        | **O(n)**           |
| Insert in Middle   | **O(n)**           |
| Delete from Middle | **O(n)**           |

---

# Key Concepts

## Arrays

An array is an ordered collection of elements stored using numeric indexes starting from **0**. JavaScript arrays are dynamic, meaning their size can automatically grow or shrink.

---

## Amortized Time

Most `push()` operations execute in **O(1)** time. Occasionally, the JavaScript engine must allocate a larger memory block and copy existing elements before inserting a new one. Because this resizing happens infrequently, the average complexity is called **Amortized O(1)**.

---

## Sparse Arrays

A sparse array contains one or more empty indexes (holes). The `length` property is determined by the **highest index + 1**, even if many positions are empty.

Example:

```javascript
const arr = [];
arr[5] = "JavaScript";

console.log(arr.length); // 6
```

---

## Custom Array Methods

### `map()`

Creates a new array by transforming every element of the original array.

### `filter()`

Creates a new array containing only the elements that satisfy a given condition.

### `reduce()`

Processes all elements and combines them into a single value such as a number, object, array, or string.

---

# Hands-on Task

This module includes a practical implementation using `reduce()` to compute nested structures, such as counting skills, grouping categories, and building frequency objects.

---

# Interview Questions Covered

* What is an Array in JavaScript?
* How are arrays stored internally?
* Why is `push()` Amortized **O(1)**?
* What is a Sparse Array?
* What is the difference between `map()`, `filter()`, and `reduce()`?
* When should `reduce()` be used?

---

# Conclusion

Understanding arrays and their internal behavior is essential for mastering JavaScript. The concepts and implementations in this module build a strong foundation for solving interview questions and real-world programming problems involving data manipulation and functional programming.
