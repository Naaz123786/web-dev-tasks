# Day 5 – Object-Oriented JavaScript & Prototype System

## Overview

Day 5 focuses on the Object-Oriented Programming (OOP) capabilities of JavaScript. This module explores how JavaScript implements inheritance through prototypes, how Constructor Functions and ES6 Classes work internally, and how Encapsulation, Mixins, and Prototype-Based Utilities help build scalable applications.

The goal of this day is to understand the relationship between JavaScript's prototype system and modern OOP features.

---

# Topics Covered

## Prototype Chain

- Prototype Chain Resolution
- Property Lookup Mechanism
- Missing Property Lookup
- Object.getPrototypeOf()
- Object.setPrototypeOf()
- Object.prototype

---

## Constructor Functions

- Constructor Functions
- Object Creation
- this Keyword
- Instance Creation
- instanceof
- new Keyword Internals
- Prototype Linking

---

## ES6 Classes

- Class Basics
- Constructor Method
- Instance Methods
- Static Methods
- Class Expressions
- Class Hoisting
- Inheritance
- Method Overriding
- Private Fields
- Private Methods

---

## Encapsulation

- Closure-Based Encapsulation
- Module Pattern
- Private Variables
- Private Fields
- Getters
- Setters
- Data Validation

---

## Mixins & Inheritance

- Mixins
- Object.assign()
- Composition over Inheritance
- User & Admin Hierarchy
- Prototype-Based Utility Functions
- Method Sharing
- Memory Optimization

---

# Folder Structure

```text
Day-5/
│
├── Prototype-Chain/
│   ├── prototype-chain-resolution.js
│   ├── missing-property-lookup.js
│   └── README.md
│
├── Constructor-Functions/
│   ├── constructor-functions.js
│   ├── new-keyword-internals.js
│   └── README.md
│
├── ES6-Classes/
│   ├── class-basics.js
│   ├── class-inheritance.js
│   ├── private-fields.js
│   └── README.md
│
├── Encapsulation/
│   ├── closure-encapsulation.js
│   ├── private-fields-encapsulation.js
│   └── README.md
│
├── Mixins-Inheritance/
│   ├── mixins.js
│   ├── user-admin-hierarchy.js
│   ├── prototype-utilities.js
│   └── README.md
│
└── README.md
```

---

# Hands-on Tasks Completed

## Task 1: Create User & Admin Class Hierarchy

Implemented:

- User Class
- Admin Class
- Inheritance using extends
- Parent Constructor using super()
- Method Overriding
- Role Management

Concepts Practiced:

- Inheritance
- Class Hierarchies
- Method Sharing

---

## Task 2: Implement Private Fields

Implemented:

- Private Properties
- Private Methods
- Getters
- Setters
- Data Validation

Concepts Practiced:

- Encapsulation
- Data Protection
- Controlled Access

---

## Task 3: Build Prototype-Based Utility Functions

Implemented:

- User Prototype Methods
- Array Prototype Utilities
- String Prototype Utilities
- Object Prototype Utilities

Concepts Practiced:

- Method Sharing
- Memory Optimization
- Prototype Lookup

---

# Learning Objectives

After completing Day 5, you will be able to:

- Explain the Prototype Chain.
- Understand Property Lookup.
- Create Constructor Functions.
- Explain how the new keyword works internally.
- Build ES6 Classes.
- Implement Inheritance.
- Use Private Fields and Private Methods.
- Apply Encapsulation techniques.
- Create Mixins.
- Build Prototype-Based Utility Functions.
- Optimize memory using shared prototype methods.

---

# Prototype Chain Resolution

When JavaScript accesses a property:

```javascript
user.name
```

Lookup Process:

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

As soon as the property is found, lookup stops.

---

# Constructor Function Lifecycle

```text
new User()

↓

Create Empty Object

{}

↓

Link Prototype

↓

Bind this

↓

Execute Constructor

↓

Return Object
```

---

# ES6 Class Internals

Although classes appear similar to Java or C++, JavaScript still uses prototypes internally.

```text
Class

↓

Constructor Function

↓

Prototype Methods

↓

Objects
```

Classes are syntactic sugar over prototype-based inheritance.

---

# Inheritance Chain

Example:

```text
Admin

↓

User

↓

Object.prototype

↓

null
```

The child class inherits properties and methods from the parent class.

---

# Encapsulation Workflow

```text
Private Data

↓

Public Methods

↓

Controlled Access

↓

Validation

↓

Safe Modification
```

Encapsulation protects internal implementation details.

---

# Mixins Workflow

```text
canEat

+

canWalk

+

logger

↓

Object.assign()

↓

Target Object
```

Mixins allow behavior reuse without deep inheritance.

---

# Prototype-Based Utility Functions

Shared prototype methods improve memory efficiency.

Example:

```javascript
User.prototype.greet = function(){

    return `Hello ${this.name}`;

};
```

All instances share the same function.

---

# Checkpoint

## What happens when accessing a missing property?

Example:

```javascript
const user = {

    name: "Naznin"

};

console.log(user.age);
```

Output:

```javascript
undefined
```

Internal Lookup:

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

JavaScript searches the entire prototype chain before returning undefined.

---

# Key Concepts Learned

- Prototype Chain
- Property Lookup
- Constructor Functions
- new Keyword Internals
- ES6 Classes
- Static Methods
- Inheritance
- Method Overriding
- Encapsulation
- Private Fields
- Getters and Setters
- Mixins
- Composition
- Prototype Utilities

---

# Interview Questions Covered

- What is the Prototype Chain?
- How does property lookup work?
- What happens when a property is missing?
- What is a Constructor Function?
- What does the new keyword do internally?
- What is the difference between Classes and Constructor Functions?
- What is Inheritance?
- Why is super() required?
- What are Private Fields?
- What is Encapsulation?
- What are Mixins?
- What is Composition over Inheritance?
- Why use Prototype Methods?
- How do prototypes improve memory usage?

---

# Technologies Used

- JavaScript (ES6+)
- Prototypes
- Constructor Functions
- Classes
- Private Fields
- Object-Oriented Programming

---

# Conclusion

Day 5 provides a complete understanding of JavaScript's object model and inheritance system. By learning Prototype Chains, Constructor Functions, ES6 Classes, Encapsulation, Mixins, and Prototype-Based Utilities, developers gain a strong foundation in Object-Oriented JavaScript and the internal mechanisms that power modern JavaScript applications.