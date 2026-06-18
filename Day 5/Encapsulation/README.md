# Encapsulation in JavaScript

## Overview

This module provides a deep understanding of **Encapsulation**, one of the four fundamental principles of Object-Oriented Programming (OOP).

Encapsulation is the process of hiding internal data and exposing only the necessary functionality to the outside world. It helps protect application state, prevents accidental modification of data, and improves maintainability.

This module explores two approaches to encapsulation in JavaScript:

1. Closure-Based Encapsulation
2. Private Fields (`#`) Based Encapsulation

---

# Topics Covered

- Encapsulation
- Data Hiding
- Closures
- Private Variables
- Module Pattern
- Private Fields
- Private Methods
- Getters
- Setters
- Data Validation
- Controlled Access

---

# Files Included

| File Name | Description |
|------------|-------------|
| `closure-encapsulation.js` | Demonstrates encapsulation using closures, private variables, counters, bank accounts, and module patterns. |
| `private-fields-encapsulation.js` | Demonstrates modern encapsulation using ES2022 private fields, private methods, getters, and setters. |

---

# Learning Objectives

After completing this module, you will be able to:

- Understand Encapsulation.
- Hide internal implementation details.
- Create private variables using closures.
- Implement the Module Pattern.
- Use Private Fields (`#`).
- Create Private Methods.
- Use Getters and Setters.
- Validate and protect application data.
- Compare Closures and Private Fields.

---

# What is Encapsulation?

Encapsulation is the process of:

- Hiding internal data.
- Restricting direct access.
- Providing controlled access through methods.

Instead of allowing direct manipulation of data:

```javascript
user.balance = -5000;
```

We expose methods:

```javascript
user.deposit(1000);

user.withdraw(500);
```

This ensures that application rules are enforced.

---

# Why Encapsulation?

Benefits:

- Data Protection
- Better Security
- Controlled Access
- Easier Maintenance
- Improved Code Organization
- Reduced Bugs

---

# Closure-Based Encapsulation

Before Private Fields were introduced, JavaScript developers commonly used Closures for encapsulation.

Example:

```javascript
function createCounter(){

    let count = 0;

    return {

        increment(){

            count++;

        },

        getCount(){

            return count;

        }

    };

}
```

Here:

```javascript
count
```

cannot be accessed directly from outside.

Only the returned methods can access it.

---

# How Closures Provide Privacy

```text
Outer Function

↓

Private Variables

↓

Return Functions

↓

Outer Function Finishes

↓

Variables Still Exist

↓

Closure
```

The returned functions remember variables from their outer scope.

---

# Module Pattern

A common use of closures is the Module Pattern.

Example:

```javascript
const calculator = (function(){

    let secret = "Private Data";

    return {

        getSecret(){

            return secret;

        }

    };

})();
```

The variable:

```javascript
secret
```

remains private.

---

# Private Fields

Modern JavaScript introduced true private properties.

Private fields use the:

```javascript
#
```

symbol.

Example:

```javascript
class User {

    #password;

}
```

Private fields can only be accessed inside the class.

---

# Private Methods

Private methods also use:

```javascript
#
```

Example:

```javascript
class Bank {

    #calculateTax(amount){

        return amount * 0.1;

    }

}
```

These methods are hidden from external code.

---

# Getters

Getters provide controlled read access.

Example:

```javascript
get salary(){

    return this.#salary;

}
```

Usage:

```javascript
employee.salary
```

---

# Setters

Setters provide controlled write access.

Example:

```javascript
set salary(value){

    if(value > 0){

        this.#salary = value;

    }

}
```

Usage:

```javascript
employee.salary = 50000;
```

---

# Data Validation

Encapsulation allows validation before modifying data.

Example:

```javascript
setPrice(price){

    if(price > 0){

        this.#price = price;

    }

}
```

Invalid values are rejected.

---

# Closure vs Private Fields

| Closures | Private Fields |
|-----------|---------------|
| Older Approach | Modern Approach |
| Function-Based | Class-Based |
| Uses Lexical Scope | Uses Native Language Feature |
| More Memory Consumption | Better Optimization |
| More Complex Syntax | Cleaner Syntax |
| Works in Older JavaScript | Requires Modern JavaScript |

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

---

# Real-World Applications

Encapsulation is used in:

- Banking Systems
- Authentication Systems
- Payment Gateways
- Shopping Carts
- User Management
- State Management
- Inventory Systems
- Enterprise Applications

---

# Key Concepts

- Encapsulation hides implementation details.
- Closures create private variables.
- Private Fields provide true privacy.
- Getters provide controlled reading.
- Setters provide controlled writing.
- Validation protects data integrity.
- Encapsulation improves maintainability.

---

# Interview Questions Covered

- What is Encapsulation?
- Why is Encapsulation important?
- How do Closures provide privacy?
- What is the Module Pattern?
- What are Private Fields?
- What are Private Methods?
- How are Private Fields declared?
- What are Getters?
- What are Setters?
- Difference between Closures and Private Fields?
- Why use Encapsulation?

---

# Conclusion

Encapsulation is a core Object-Oriented Programming principle that improves security, maintainability, and reliability of applications. JavaScript supports encapsulation through both Closures and modern Private Fields. Understanding these techniques is essential for building scalable applications and for mastering advanced JavaScript concepts.