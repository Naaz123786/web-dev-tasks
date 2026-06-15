# JavaScript Deep Dive - Day 2 Assignment

# Overview

This repository contains my **Day 2 JavaScript Deep Dive Assignment**, focusing on **functions, lexical scope, closures, pure and impure functions, and IIFE (Immediately Invoked Function Expressions)**. It also includes practical implementations demonstrating real-world usage of closures and function factories.

---

# Topics Covered

* Function Declarations
* Function Expressions
* Arrow Functions
* Lexical Scope Chain Resolution
* Closures (Deep Dive)
* Pure Functions
* Impure Functions
* IIFE (Immediately Invoked Function Expression)
* Module Encapsulation using Closures

---

# Theory

## 1. Function Declaration

A function declaration is defined using the `function` keyword and is hoisted, meaning it can be called before its declaration.

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(5, 3));
```

Output

```
8
```

---

## 2. Function Expression

A function expression stores a function inside a variable. It is not fully hoisted like a function declaration.

```javascript
const multiply = function(a, b) {
    return a * b;
};

console.log(multiply(4, 5));
```

Output

```
20
```

---

## 3. Arrow Function

Arrow functions provide a shorter syntax and do not have their own `this`.

```javascript
const subtract = (a, b) => a - b;

console.log(subtract(10, 4));
```

Output

```
6
```

---

## Difference Between Declaration, Expression, and Arrow Function

| Function Declaration             | Function Expression                    | Arrow Function                         |
| -------------------------------- | -------------------------------------- | -------------------------------------- |
| Hoisted                          | Not fully hoisted                      | Not fully hoisted                      |
| Can be called before declaration | Cannot be called before initialization | Cannot be called before initialization |
| Uses `function` keyword          | Stored in a variable                   | Short syntax using `=>`                |
| Has its own `this`               | Has its own `this`                     | Does not have its own `this`           |

---

# Lexical Scope Chain

Lexical scope means a function can access variables from the scope where it was created.

```javascript
let a = 10;

function outer() {
    let b = 20;

    function inner() {
        console.log(a + b);
    }

    inner();
}

outer();
```

Output

```
30
```

Scope Resolution

```
inner()

↓

outer()

↓

Global Scope

↓

null
```

---

# Closures

A closure is created when an inner function remembers and accesses variables from its outer function even after the outer function has finished execution.

Example:

```javascript
function outer() {
    let count = 0;

    return function() {
        count++;
        return count;
    };
}

const counter = outer();

console.log(counter());
console.log(counter());
console.log(counter());
```

Output

```
1
2
3
```

---

# Pure Function

A pure function always returns the same output for the same input and does not modify external state.

```javascript
function add(a, b) {
    return a + b;
}

console.log(add(2, 3));
```

Output

```
5
```

---

# Impure Function

An impure function depends on or modifies external variables.

```javascript
let total = 0;

function update(value) {
    total += value;
    return total;
}

console.log(update(5));
console.log(update(5));
```

Output

```
5
10
```

---

# IIFE (Immediately Invoked Function Expression)

An IIFE executes immediately after it is defined and helps avoid polluting the global scope.

```javascript
(function() {
    console.log("IIFE Executed");
})();
```

Output

```
IIFE Executed
```

---

# Module Encapsulation Example

```javascript
const UserModule = (function() {

    let username = "Naznin";

    return {

        getUsername() {
            return username;
        }

    };

})();

console.log(UserModule.getUsername());
```

Output

```
Naznin
```

---

# Hands-on Tasks

## Task 1: Build a Closure-Based Counter System

```javascript
function createCounter() {

    let count = 0;

    return function() {
        count++;
        return count;
    };

}

const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());
```

Output

```
1
2
3
```

---

## Task 2: Create a Function Factory Returning Multiple Utilities

```javascript
function calculator() {

    return {

        add(a, b) {
            return a + b;
        },

        subtract(a, b) {
            return a - b;
        },

        multiply(a, b) {
            return a * b;
        },

        divide(a, b) {
            return a / b;
        }

    };

}

const calc = calculator();

console.log(calc.add(10, 5));
console.log(calc.multiply(4, 6));
```

Output

```
15
24
```

---

## Task 3: Implement Private Variables Using Closures

```javascript
function createBankAccount() {

    let balance = 1000;

    return {

        deposit(amount) {
            balance += amount;
            return balance;
        },

        withdraw(amount) {
            balance -= amount;
            return balance;
        },

        getBalance() {
            return balance;
        }

    };

}

const account = createBankAccount();

console.log(account.deposit(500));
console.log(account.withdraw(300));
console.log(account.getBalance());
```

Output

```
1500
1200
1200
```

Trying to access:

```javascript
console.log(account.balance);
```

Output

```
undefined
```

because `balance` is private inside the closure.

---

# Checkpoint

## Explain why closures retain outer variables

Closures retain outer variables because JavaScript functions preserve their **lexical environment**. When an inner function references variables from its outer function, those variables remain in memory even after the outer function has completed execution. This allows the inner function to access and modify them whenever it is called later.

---

# Project Structure

```
javascript-day2/
│
├── README.md
├── 01-functions.js
├── 02-closure-counter.js
├── 03-function-factory.js
├── 04-private-variables.js

```

---

# Technologies Used

* JavaScript (ES6+)
* Node.js / Browser Console
* Git
* GitHub

---

# Learning Outcomes

After completing this assignment, I learned:

* The differences between function declarations, expressions, and arrow functions.
* How lexical scope works in JavaScript.
* How closures preserve variables and enable data privacy.
* The difference between pure and impure functions.
* How IIFEs help with encapsulation.
* How to build reusable utilities using function factories.
* How closures can implement private variables.

---

# Author

**Naznin Akhtar**

JavaScript Deep Dive Learning Journey 🚀