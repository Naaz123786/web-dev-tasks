# Objects in JavaScript

## Overview

This module provides a comprehensive understanding of **JavaScript Objects** and the **Prototype System**. It explains how objects store data, how properties are accessed and modified, why objects are reference types, and how the prototype chain enables inheritance and method sharing.

---

# Topics Covered

* Object Data Structures
* Key-Value Pairs
* Dot Notation and Bracket Notation
* Dynamic Properties
* Reference Type Behavior
* Object Methods
* Prototype
* Prototype Chain
* Constructor Functions
* Shared Prototype Methods

---

# Files Included

| File Name                   | Description                                                                         |
| --------------------------- | ----------------------------------------------------------------------------------- |
| `object-data-structures.js` | Explains object creation, property access, dynamic updates, and reference behavior. |
| `prototypes.js`             | Explains prototypes, prototype chain, constructor functions, and shared methods.    |

---

# Learning Objectives

After completing this module, you will be able to:

* Understand how JavaScript objects store data.
* Explain why objects are reference types.
* Access object properties using different techniques.
* Add, update, and delete object properties.
* Understand how prototypes work.
* Explain the prototype chain.
* Create shared methods using prototypes.
* Differentiate between own properties and inherited properties.

---

# Object Data Structure

An object is a collection of **key-value pairs**.

Example:

```javascript id="egab31"
const student = {
    name: "Ali",
    age: 20
};
```

Here:

* `name` and `age` are **keys**.
* `"Ali"` and `20` are **values**.

---

# Property Access

JavaScript provides two ways to access properties:

### Dot Notation

```javascript id="6s48hi"
student.name
```

### Bracket Notation

```javascript id="1kgjqt"
student["name"]
```

---

# Dynamic Objects

Objects are dynamic, meaning properties can be added, updated, or removed at runtime.

Example:

```javascript id="sqg7r8"
student.city = "Delhi";

student.age = 21;

delete student.city;
```

---

# Objects are Reference Types

Objects are stored by **reference**, not by value.

Example:

```javascript id="pq1wca"
const a = {
    name: "Ali"
};

const b = a;

b.name = "Sara";
```

Now both `a.name` and `b.name` will be `"Sara"` because they point to the same object in memory.

---

# Prototype

Every JavaScript object has an internal prototype from which it can inherit properties and methods.

Example:

```javascript id="8ul8dc"
const person = {
    name: "Ali"
};

person.toString();
```

The `toString()` method is inherited from `Object.prototype`.

---

# Prototype Chain

Property lookup follows this order:

```text id="zbikb4"
Current Object

↓

Prototype

↓

Parent Prototype

↓

null
```

If the property is not found anywhere in the chain, JavaScript returns `undefined`.

---

# Constructor Functions

Constructor functions allow multiple objects to share the same structure.

Example:

```javascript id="5wlm1q"
function Student(name) {
    this.name = name;
}

const s1 = new Student("Ali");
```

---

# Prototype Methods

Methods can be attached to the prototype so that all instances share the same function.

Example:

```javascript id="djlwmn"
Student.prototype.sayHello = function () {
    return "Hello " + this.name;
};
```

This is more memory-efficient than creating the same method for every object.

---

# Key Concepts

* Objects store data as key-value pairs.
* Objects are reference types.
* Objects can be modified dynamically.
* Every object has a prototype.
* The prototype chain enables inheritance.
* Prototype methods are shared among all instances.

---

# Interview Questions Covered

* What is an Object in JavaScript?
* Why are Objects called Reference Types?
* What is a Prototype?
* What is the Prototype Chain?
* How does JavaScript search for a property?
* What is the difference between own properties and inherited properties?
* Why do we use prototype methods?

---

# Conclusion

Objects are one of the fundamental building blocks of JavaScript. Understanding object behavior, references, and prototypes is essential for writing efficient applications and answering advanced JavaScript interview questions related to inheritance, memory optimization, and object-oriented programming.
