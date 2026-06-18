# ES6 Classes in JavaScript

## Overview

This module provides a comprehensive understanding of **ES6 Classes**, one of the most important features introduced in ECMAScript 2015 (ES6). Classes provide a cleaner and more structured syntax for creating objects and implementing object-oriented programming concepts in JavaScript.

Although classes look similar to classes in languages such as Java, C++, and C#, they are actually built on top of JavaScript's existing **prototype-based inheritance system**.

This module covers class creation, constructors, instance methods, static methods, inheritance, method overriding, and private fields.

---

# Topics Covered

- Introduction to ES6 Classes
- Constructor Method
- Instance Methods
- Static Methods
- Class Expressions
- Class Hoisting Behavior
- Inheritance
- extends Keyword
- super Keyword
- Method Overriding
- Multi-Level Inheritance
- Private Fields
- Private Methods
- Getters and Setters
- Encapsulation

---

# Files Included

| File Name | Description |
|-----------|-------------|
| `class-basics.js` | Covers class creation, constructors, instance methods, static methods, and class behavior. |
| `class-inheritance.js` | Covers inheritance, extends, super, method overriding, and multi-level inheritance. |
| `private-fields.js` | Covers private fields, private methods, getters, setters, and encapsulation. |

---

# Learning Objectives

After completing this module, you will be able to:

- Create and use ES6 classes.
- Understand constructors and object initialization.
- Implement instance methods and static methods.
- Understand how classes work internally.
- Create parent-child relationships using inheritance.
- Use `extends` and `super`.
- Implement method overriding.
- Use private fields and private methods.
- Apply encapsulation principles.
- Understand the relationship between classes and prototypes.

---

# What are ES6 Classes?

Classes provide a cleaner syntax for creating objects.

Example:

```javascript
class User {

    constructor(name){

        this.name = name;

    }

}
```

Creating an object:

```javascript
const user = new User("Ali");
```

---

# Important Concept

Classes are not a new object model.

Internally:

```javascript
class User {

}
```

is still based on:

```javascript
function User(){

}
```

JavaScript continues to use prototype-based inheritance.

---

# Constructor Method

The constructor method initializes object properties when an object is created.

Example:

```javascript
class User {

    constructor(name, age){

        this.name = name;

        this.age = age;

    }

}
```

The constructor automatically executes when `new` is used.

---

# Instance Methods

Methods defined inside a class become available to all instances.

Example:

```javascript
class User {

    constructor(name){

        this.name = name;

    }

    greet(){

        return `Hello ${this.name}`;

    }

}
```

---

# Static Methods

Static methods belong to the class itself rather than its instances.

Example:

```javascript
class Calculator {

    static add(a,b){

        return a+b;

    }

}
```

Usage:

```javascript
Calculator.add(10,20);
```

---

# Class Expressions

Classes can also be assigned to variables.

Example:

```javascript
const Employee = class {

    constructor(name){

        this.name = name;

    }

};
```

---

# Class Hoisting

Unlike function declarations, classes cannot be used before they are declared.

Example:

```javascript
const user = new Demo();

class Demo {

}
```

Result:

```javascript
ReferenceError
```

This occurs because classes remain inside the Temporal Dead Zone (TDZ).

---

# Inheritance

Inheritance allows a class to acquire properties and methods from another class.

Example:

```javascript
class User {

    greet(){

        return "Hello";

    }

}

class Admin extends User {

}
```

Now `Admin` automatically inherits `greet()`.

---

# extends Keyword

The `extends` keyword creates a parent-child relationship between classes.

Example:

```javascript
class Child extends Parent {

}
```

Inheritance chain:

```text
Child

↓

Parent

↓

Object.prototype

↓

null
```

---

# super Keyword

The `super` keyword is used to access parent class functionality.

### Parent Constructor

```javascript
class User {

    constructor(name){

        this.name = name;

    }

}
```

```javascript
class Admin extends User {

    constructor(name,role){

        super(name);

        this.role = role;

    }

}
```

---

### Parent Method

```javascript
class User {

    greet(){

        return "Hello";

    }

}
```

```javascript
class Admin extends User {

    greet(){

        return super.greet() + " Admin";

    }

}
```

---

# Method Overriding

A child class can provide its own implementation of a parent method.

Example:

```javascript
class Vehicle {

    start(){

        return "Vehicle Started";

    }

}

class Car extends Vehicle {

    start(){

        return "Car Started";

    }

}
```

---

# Multi-Level Inheritance

Inheritance can continue through multiple levels.

Example:

```text
Child

↓

Parent

↓

GrandParent

↓

Object.prototype

↓

null
```

---

# Private Fields

ES2022 introduced true private fields.

Private fields use the `#` symbol.

Example:

```javascript
class User {

    #password;

}
```

Private fields are accessible only inside the class.

---

# Private Methods

Private methods also use the `#` symbol.

Example:

```javascript
class Bank {

    #calculateTax(amount){

        return amount * 0.1;

    }

}
```

---

# Getters and Setters

Getters provide controlled reading.

Example:

```javascript
get salary(){

    return this.#salary;

}
```

Setters provide controlled updates.

Example:

```javascript
set salary(value){

    if(value > 0){

        this.#salary = value;

    }

}
```

---

# Encapsulation

Encapsulation means hiding internal implementation details and exposing only necessary functionality.

Benefits:

- Better security
- Data protection
- Controlled access
- Cleaner code

Private fields are one of the strongest forms of encapsulation in modern JavaScript.

---

# Internal Class Structure

```text
Class

↓

Constructor Function

↓

Prototype Methods

↓

Object Creation

↓

Prototype Chain
```

Even ES6 classes continue to use JavaScript's prototype system internally.

---

# Key Concepts

- Classes are syntactic sugar over prototypes.
- Constructors initialize object data.
- Methods are stored on the prototype.
- Static methods belong to the class.
- Inheritance uses `extends`.
- Parent functionality is accessed through `super`.
- Private fields use `#`.
- Getters and setters provide controlled access.
- Encapsulation protects internal data.

---

# Interview Questions Covered

- What are ES6 Classes?
- Are Classes different from Constructor Functions?
- What is a constructor?
- What are instance methods?
- What are static methods?
- What is inheritance?
- What does extends do?
- Why is super required?
- What is method overriding?
- What are private fields?
- What are private methods?
- What is encapsulation?
- Are classes hoisted?

---

# Conclusion

ES6 Classes provide a modern and structured way to work with objects and object-oriented programming in JavaScript. Understanding classes, inheritance, private fields, and encapsulation is essential for building scalable applications and succeeding in advanced JavaScript interviews. While classes simplify syntax, they still rely on JavaScript's powerful prototype-based inheritance system under the hood.