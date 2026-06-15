# Destructuring in JavaScript

## Overview

This module provides a comprehensive understanding of **Destructuring** in JavaScript. Destructuring is an ES6 feature that allows developers to extract values from objects and arrays into separate variables in a clean and concise way.

It is widely used in modern JavaScript, React, Node.js, APIs, and asynchronous programming.

---

# Topics Covered

* Object Destructuring
* Array Destructuring
* Nested Destructuring
* Default Values
* Variable Renaming (Aliasing)
* Rest Operator
* Reusable Destructuring Utilities

---

# Files Included

| File Name                  | Description                                                                                         |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| `object-destructuring.js`  | Demonstrates extracting properties from objects using destructuring syntax.                         |
| `array-destructuring.js`   | Demonstrates extracting values from arrays, skipping values, default values, and the rest operator. |
| `nested-destructuring.js`  | Demonstrates destructuring nested objects and nested arrays.                                        |
| `destructuring-utility.js` | Implements reusable utility functions such as `pick()` and `omit()` for object manipulation.        |

---

# Learning Objectives

After completing this module, you will be able to:

* Understand the concept of destructuring.
* Extract values from objects efficiently.
* Extract values from arrays efficiently.
* Work with nested objects and arrays.
* Rename variables during destructuring.
* Use default values when properties are missing.
* Use the rest operator to collect remaining values.
* Build reusable utilities for object manipulation.

---

# Object Destructuring

Object destructuring extracts object properties into variables.

Example:

```javascript id="1p1g0g"
const student = {
    name: "Ali",
    age: 20
};

const { name, age } = student;
```

Benefits:

* Cleaner syntax
* Less repetitive code
* Improved readability

---

# Array Destructuring

Array destructuring extracts values based on their position.

Example:

```javascript id="vbtmzo"
const numbers = [10, 20, 30];

const [first, second, third] = numbers;
```

---

# Skipping Values

Values can be skipped using commas.

Example:

```javascript id="t7gtn0"
const numbers = [10, 20, 30];

const [first, , third] = numbers;
```

Result:

* `first` → `10`
* `third` → `30`

---

# Default Values

Default values are used when an element or property does not exist.

Example:

```javascript id="cuh5ri"
const user = {
    name: "Ali"
};

const { name, city = "Delhi" } = user;
```

Result:

* `name` → `"Ali"`
* `city` → `"Delhi"`

---

# Nested Destructuring

Nested destructuring extracts values from nested objects or arrays.

Example:

```javascript id="zkwwna"
const student = {
    address: {
        city: "Delhi"
    }
};

const {
    address: { city }
} = student;
```

---

# Rest Operator

The rest operator (`...`) collects the remaining values into a new object or array.

Example:

```javascript id="tkdr3m"
const user = {
    name: "Ali",
    age: 20,
    city: "Delhi"
};

const { name, ...details } = user;
```

Result:

* `name` → `"Ali"`
* `details` → `{ age: 20, city: "Delhi" }`

---

# Reusable Utilities

This module includes reusable utility functions such as:

## pick()

Returns a new object containing only selected properties.

Example:

```javascript id="jxjghg"
pick(user, ["name", "city"]);
```

---

## omit()

Returns a new object after removing selected properties.

Example:

```javascript id="b9ppjo"
omit(user, ["age"]);
```

---

# Practical Applications

Destructuring is commonly used in:

* React Components
* API Response Handling
* Node.js Applications
* Configuration Objects
* Function Parameters
* Data Transformation
* Utility Libraries

---

# Interview Questions Covered

* What is Destructuring in JavaScript?
* What is Object Destructuring?
* What is Array Destructuring?
* What is Nested Destructuring?
* What is Variable Aliasing?
* What are Default Values?
* What is the Rest Operator?
* What is the purpose of `pick()` and `omit()` utilities?

---

# Conclusion

Destructuring is one of the most useful ES6 features for writing clean, maintainable, and concise JavaScript code. Mastering object and array destructuring, nested extraction, default values, and reusable utilities greatly improves productivity and is an important skill for technical interviews and modern web development.
