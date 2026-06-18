# Prototype Chain in JavaScript

## Overview

This module provides a deep understanding of the **Prototype Chain** and **Property Lookup Mechanism** in JavaScript. Every object in JavaScript is connected to another object called its prototype, which enables inheritance and property sharing.

Understanding prototype chain resolution is essential for mastering JavaScript object behavior, inheritance, and interview questions related to object lookup and memory optimization.

---

# Topics Covered

- Prototype Chain
- Property Lookup Mechanism
- Prototype Resolution
- Object Inheritance
- Object.getPrototypeOf()
- Object.setPrototypeOf()
- Missing Property Lookup
- hasOwnProperty()
- in Operator
- Object.prototype

---

# Files Included

| File Name | Description |
|-----------|-------------|
| `prototype-chain-resolution.js` | Explains how JavaScript resolves properties through the prototype chain. |
| `missing-property-lookup.js` | Demonstrates what happens when a property does not exist and how JavaScript searches through prototypes. |

---

# Learning Objectives

After completing this module, you will be able to:

- Understand the Prototype Chain.
- Explain property lookup in JavaScript.
- Understand how inheritance works through prototypes.
- Explain why objects can access methods such as `toString()`.
- Differentiate between own properties and inherited properties.
- Understand missing property lookup behavior.
- Use `hasOwnProperty()` and the `in` operator correctly.

---

# What is a Prototype?

A Prototype is an object from which another object inherits properties and methods.

Example:

```javascript
const user = {
    name: "Ali"
};
```

The `user` object automatically inherits from:

```javascript
Object.prototype
```

through the Prototype Chain.

---

# Prototype Chain

A Prototype Chain is a sequence of linked objects used during property lookup.

Example:

```text
user

↓

Object.prototype

↓

null
```

When JavaScript cannot find a property in the current object, it continues searching in its prototype.

---

# Property Lookup Process

Example:

```javascript
user.name
```

JavaScript performs:

```text
user

↓

Property Found

↓

Return Value
```

---

Example:

```javascript
user.age
```

JavaScript performs:

```text
user

↓

Prototype

↓

Object.prototype

↓

null

↓

undefined
```

---

# Accessing Inherited Methods

Example:

```javascript
const user = {
    name: "Ali"
};

console.log(user.toString());
```

Even though `toString()` is not present inside `user`, JavaScript finds it in:

```javascript
Object.prototype
```

through the Prototype Chain.

---

# Multi-Level Prototype Chain

Example:

```text
child

↓

parent

↓

grandParent

↓

Object.prototype

↓

null
```

Property lookup starts from the current object and continues upward until the property is found or the chain ends.

---

# Missing Property Lookup

Example:

```javascript
const user = {
    name: "Ali"
};

console.log(user.salary);
```

Output:

```javascript
undefined
```

Lookup Process:

```text
user

↓

Prototype

↓

Object.prototype

↓

null

↓

undefined
```

---

# hasOwnProperty()

Checks whether a property belongs directly to the object.

Example:

```javascript
user.hasOwnProperty("name");
```

Returns:

```javascript
true
```

---

# in Operator

Checks both own properties and inherited properties.

Example:

```javascript
"name" in user
```

Returns:

```javascript
true
```

The `in` operator searches the entire prototype chain.

---

# Difference Between hasOwnProperty() and in

| hasOwnProperty() | in |
|------------------|----|
| Checks only own properties | Checks own + inherited properties |
| Does not search prototypes | Searches entire prototype chain |
| Returns true only if property belongs directly to object | Returns true if property exists anywhere in chain |

---

# Property Lookup Flow

```text
Current Object

↓

Prototype

↓

Parent Prototype

↓

Object.prototype

↓

null
```

As soon as a property is found, JavaScript stops searching.

---

# Key Concepts

- Every object has a prototype.
- JavaScript uses prototypes for inheritance.
- Property lookup starts from the current object.
- Lookup continues through the prototype chain.
- Missing properties return `undefined`.
- The prototype chain always ends at `null`.
- Built-in methods come from `Object.prototype`.

---

# Interview Questions Covered

- What is a Prototype?
- What is a Prototype Chain?
- How does property lookup work?
- What happens when a property is missing?
- Why does JavaScript return `undefined`?
- What is the difference between `hasOwnProperty()` and `in`?
- Why can objects use methods like `toString()`?
- What is the end of the prototype chain?

---

# Checkpoint

## What happens when accessing a missing property?

JavaScript does not immediately return `undefined`.

Instead, it performs a lookup:

```text
Current Object

↓

Prototype

↓

Object.prototype

↓

null

↓

undefined
```

Only after the complete search fails does JavaScript return:

```javascript
undefined
```

---

# Conclusion

The Prototype Chain is one of the most fundamental concepts in JavaScript. It enables inheritance, method sharing, and efficient memory usage. Understanding how property lookup works and how JavaScript resolves missing properties is essential for writing efficient code and succeeding in advanced JavaScript interviews.