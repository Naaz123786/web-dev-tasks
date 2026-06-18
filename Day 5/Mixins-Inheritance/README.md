# Mixins & Inheritance in JavaScript

## Overview

This module explores **Mixins**, **Inheritance**, and **Prototype-Based Utility Functions** in JavaScript.

These concepts help developers build reusable, maintainable, and scalable applications by sharing behavior across objects and classes.

The module demonstrates how JavaScript supports code reuse through inheritance and composition, and how prototype methods can be used to optimize memory usage.

---

# Topics Covered

- Mixins
- Object Composition
- Object.assign()
- Code Reusability
- Inheritance
- Class Hierarchies
- User & Admin Relationships
- Method Overriding
- Prototype-Based Utilities
- Prototype Method Sharing
- Memory Optimization

---

# Files Included

| File Name | Description |
|------------|-------------|
| `mixins.js` | Demonstrates reusable behavior using Mixins and Object.assign(). |
| `user-admin-hierarchy.js` | Implements User and Admin class hierarchy using inheritance. |
| `prototype-utilities.js` | Demonstrates reusable utility functions using prototypes. |

---

# Learning Objectives

After completing this module, you will be able to:

- Understand Mixins.
- Apply Composition over Inheritance.
- Create reusable behaviors.
- Build class hierarchies.
- Implement inheritance using ES6 Classes.
- Override inherited methods.
- Create prototype-based utility functions.
- Understand memory optimization through prototypes.

---

# What are Mixins?

A Mixin is a reusable object that contains methods which can be added to other objects or classes.

Example:

```javascript
const canEat = {

    eat(){

        return "Eating";

    }

};
```

Mixin can be added using:

```javascript
Object.assign(
    targetObject,
    canEat
);
```

---

# Why Use Mixins?

Benefits:

- Reusable Behavior
- Flexible Design
- Avoid Deep Inheritance
- Composition-Based Development

Instead of:

```text
Animal

↓

Dog

↓

SuperDog

↓

UltraDog
```

We combine behaviors:

```text
canEat

+

canWalk

+

canFly

↓

Object
```

---

# Object.assign()

`Object.assign()` copies properties from one object into another.

Example:

```javascript
Object.assign(
    person,
    canEat,
    canWalk
);
```

The object now contains methods from both mixins.

---

# Composition Over Inheritance

Composition means building objects from small reusable pieces.

Example:

```text
Object

↓

canEat

↓

canWalk

↓

logger
```

Instead of inheriting everything from a parent class.

Benefits:

- Better Flexibility
- Less Coupling
- Easier Maintenance

---

# Class Hierarchy

A hierarchy represents parent-child relationships.

Example:

```text
User

↓

Admin
```

The child class automatically receives properties and methods from the parent class.

---

# User & Admin Hierarchy

Parent Class:

```javascript
class User {

}
```

Child Class:

```javascript
class Admin extends User {

}
```

Relationship:

```text
Admin

↓

User

↓

Object.prototype

↓

null
```

---

# Inheritance Benefits

- Code Reuse
- Shared Functionality
- Cleaner Design
- Reduced Duplication

---

# Method Overriding

A child class can replace a parent method.

Example:

```javascript
class User {

    login(){

        return "User Login";

    }

}
```

```javascript
class Admin extends User {

    login(){

        return "Admin Login";

    }

}
```

The child version takes precedence.

---

# super()

The `super()` keyword is used to access parent functionality.

Parent Constructor:

```javascript
super(name);
```

Parent Method:

```javascript
super.login();
```

---

# Prototype-Based Utility Functions

JavaScript stores shared methods inside prototypes.

Example:

```javascript
function User(name){

    this.name = name;

}
```

```javascript
User.prototype.greet = function(){

    return `Hello ${this.name}`;

};
```

Every instance shares the same method.

---

# Prototype Method Sharing

Without Prototypes:

```text
User1

↓

Own greet()

User2

↓

Own greet()

User3

↓

Own greet()
```

Multiple copies exist in memory.

---

With Prototypes:

```text
User1

↓

User.prototype.greet()

User2

↓

User.prototype.greet()

User3

↓

User.prototype.greet()
```

Single shared method.

---

# Prototype Lookup

When a method is called:

```javascript
user.greet();
```

JavaScript searches:

```text
user

↓

User.prototype

↓

Object.prototype

↓

null
```

As soon as the method is found, lookup stops.

---

# Memory Optimization

Prototype methods:

- Reduce memory consumption
- Improve scalability
- Prevent duplicate function creation

This is why JavaScript's built-in methods are prototype methods.

Examples:

```javascript
Array.prototype.map

Array.prototype.filter

Array.prototype.reduce

String.prototype.toUpperCase
```

---

# Real-World Applications

These concepts are commonly used in:

- Authentication Systems
- Admin Panels
- User Management Systems
- E-commerce Applications
- Dashboard Applications
- Enterprise Software
- JavaScript Frameworks

---

# Key Concepts

- Mixins provide reusable behavior.
- Composition is often preferred over deep inheritance.
- Inheritance creates parent-child relationships.
- Child classes inherit parent functionality.
- Methods can be overridden.
- Prototype methods are shared among instances.
- Prototypes optimize memory usage.
- JavaScript internally uses prototypes for inheritance.

---

# Interview Questions Covered

- What is a Mixin?
- Why use Mixins?
- What is Composition over Inheritance?
- What does Object.assign() do?
- What is Inheritance?
- What does extends do?
- What is Method Overriding?
- What does super() do?
- Why use Prototype Methods?
- How do Prototype Utilities work?
- What are the memory advantages of prototypes?

---

# Conclusion

Mixins, Inheritance, and Prototype Utilities are powerful tools for building reusable and maintainable JavaScript applications. Understanding when to use composition, inheritance, and prototype sharing helps developers design scalable systems while optimizing memory usage and reducing code duplication.