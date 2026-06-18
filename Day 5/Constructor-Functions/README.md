# Constructor Functions in JavaScript

## Overview

This module provides a deep understanding of **Constructor Functions** and the **`new` keyword internals** in JavaScript. Before ES6 Classes were introduced, Constructor Functions were the primary way to create multiple objects with the same structure and behavior.

This module explains how Constructor Functions work, how objects are created, what the `new` keyword does internally, prototype linking, `this` binding, and object instantiation.

---

# Topics Covered

- Constructor Functions
- Object Creation
- `this` Keyword
- Instance Creation
- Reusable Object Templates
- `instanceof`
- `new` Keyword Internals
- Prototype Linking
- Constructor Return Behavior
- Custom Implementation of `new`

---

# Files Included

| File Name | Description |
|-----------|-------------|
| `constructor-functions.js` | Explains Constructor Functions, object creation, instance methods, and reusable object structures. |
| `new-keyword-internals.js` | Explains the internal working of the `new` keyword, prototype linking, and custom implementation of `new`. |

---

# Learning Objectives

After completing this module, you will be able to:

- Understand Constructor Functions.
- Create multiple objects using reusable templates.
- Explain how the `new` keyword works internally.
- Understand prototype linking.
- Understand `this` binding inside constructors.
- Explain constructor return behavior.
- Implement a custom version of the `new` keyword.
- Answer advanced interview questions related to object creation.

---

# What is a Constructor Function?

A Constructor Function is a special function used to create and initialize objects.

By convention, Constructor Function names start with a capital letter.

Example:

```javascript
function User(name, age){

    this.name = name;

    this.age = age;

}
```

Creating objects:

```javascript
const user1 = new User("Ali",20);

const user2 = new User("Sara",21);
```

---

# Why Use Constructor Functions?

Without Constructor Functions:

```javascript
const user1 = {
    name:"Ali"
};

const user2 = {
    name:"Sara"
};

const user3 = {
    name:"John"
};
```

This creates repetitive code.

With Constructor Functions:

```javascript
function User(name){

    this.name = name;

}

const user1 = new User("Ali");

const user2 = new User("Sara");

const user3 = new User("John");
```

The structure becomes reusable.

---

# The `this` Keyword

Inside a Constructor Function:

```javascript
function User(name){

    this.name = name;

}
```

`this` refers to the newly created object.

Example:

```javascript
const user = new User("Ali");
```

Internally:

```javascript
user.name = "Ali";
```

---

# The `new` Keyword

When using:

```javascript
const user = new User("Ali",20);
```

JavaScript performs several internal operations automatically.

---

# Internal Steps of `new`

### Step 1

Create an empty object.

```javascript
{}
```

---

### Step 2

Link the object to the constructor's prototype.

```javascript
object.__proto__ = User.prototype;
```

---

### Step 3

Bind `this`.

```javascript
this = object;
```

---

### Step 4

Execute the constructor function.

```javascript
User.call(object);
```

---

### Step 5

Return the created object.

```javascript
return object;
```

---

# Internal Flow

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

# Prototype Linking

Objects created using a Constructor Function are automatically linked to the constructor's prototype.

Example:

```javascript
function User(){}

const user = new User();
```

Relationship:

```text
user

↓

User.prototype

↓

Object.prototype

↓

null
```

---

# instanceof Operator

The `instanceof` operator checks whether an object was created from a particular Constructor Function.

Example:

```javascript
user instanceof User
```

Output:

```javascript
true
```

---

# Constructor Return Behavior

### Returning an Object

```javascript
function Product(){

    this.name = "Laptop";

    return {

        custom:true

    };

}
```

Output:

```javascript
{
    custom:true
}
```

The returned object replaces the default object.

---

### Returning a Primitive

```javascript
function Employee(){

    this.name = "David";

    return 100;

}
```

Output:

```javascript
Employee {
    name:"David"
}
```

Primitive values are ignored.

---

# Custom Implementation of `new`

A simplified implementation:

```javascript
function customNew(Constructor,...args){

    const obj = {};

    Object.setPrototypeOf(
        obj,
        Constructor.prototype
    );

    Constructor.apply(obj,args);

    return obj;

}
```

This demonstrates how `new` works internally.

---

# Key Concepts

- Constructor Functions create reusable object templates.
- The `new` keyword automates object creation.
- `this` refers to the newly created object.
- Prototype linking enables inheritance.
- Objects created with `new` are connected to the constructor's prototype.
- Constructors can return custom objects.
- Primitive return values are ignored.

---

# Interview Questions Covered

- What is a Constructor Function?
- Why do we use Constructor Functions?
- What does the `new` keyword do?
- What does `this` refer to inside a Constructor Function?
- How does prototype linking work?
- What is the purpose of `instanceof`?
- What happens when a constructor returns an object?
- What happens when a constructor returns a primitive value?
- Can you implement your own version of the `new` keyword?

---

# Conclusion

Constructor Functions are a foundational concept in JavaScript and form the basis of object creation and inheritance. Understanding how Constructor Functions and the `new` keyword work internally provides deeper insight into JavaScript's prototype system and prepares developers for advanced concepts such as ES6 Classes, inheritance, and object-oriented programming.