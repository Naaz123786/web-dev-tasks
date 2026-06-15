# Deep Copy vs Shallow Copy in JavaScript

## Overview

This module provides a detailed understanding of **Shallow Copy** and **Deep Copy** in JavaScript. It explains how objects are copied, how memory references work, and why modifying nested objects behaves differently in shallow and deep copies.

Understanding these concepts is essential for JavaScript, React, Node.js, and technical interviews.

---

# Topics Covered

* Shallow Copy
* Deep Copy
* Object References
* Nested Objects
* Nested Arrays
* Spread Operator (`...`)
* `Object.assign()`
* Recursive Deep Clone Function
* Difference Between Deep Copy and Shallow Copy

---

# Files Included

| File Name         | Description                                                                                                   |
| ----------------- | ------------------------------------------------------------------------------------------------------------- |
| `shallow-copy.js` | Explains shallow copy, reference sharing, and examples using the spread operator and `Object.assign()`.       |
| `deep-clone.js`   | Implements a recursive deep clone function and demonstrates independent copying of nested objects and arrays. |

---

# Learning Objectives

After completing this module, you will be able to:

* Understand how JavaScript copies objects.
* Explain why objects are reference types.
* Differentiate between shallow copy and deep copy.
* Understand the behavior of nested objects and arrays.
* Implement a recursive deep cloning function.
* Answer interview questions related to object copying.

---

# Shallow Copy

A **Shallow Copy** creates a new object but copies **only the first level** of properties.

If an object contains nested objects or arrays, those nested values are **shared by reference**.

### Common Ways to Create a Shallow Copy

* Spread Operator (`...`)
* `Object.assign()`

### Example

```javascript id="1m9hko"
const obj = {
  name: "Ali",
  address: {
    city: "Delhi"
  }
};

const copy = {
  ...obj
};
```

Changing:

```javascript id="pxjlwm"
copy.address.city = "Mumbai";
```

also changes:

```javascript id="lgfvkr"
obj.address.city
```

because both objects share the same nested reference.

---

# Deep Copy

A **Deep Copy** creates a completely independent copy of an object.

Every nested object and array is recursively copied into new memory, so changes in the copied object do not affect the original object.

### Example

```javascript id="psjpc7"
const copied = deepClone(original);
```

After:

```javascript id="a9x62l"
copied.address.city = "Mumbai";
```

the original object remains unchanged.

---

# Why Not Use JSON.parse(JSON.stringify())?

Although it is commonly used, it has several limitations:

* Does not preserve functions.
* Removes `undefined` values.
* Converts `Date` objects into strings.
* Does not support `Map` and `Set`.
* Fails with circular references.

Therefore, a recursive deep clone function is a better learning approach.

---

# Difference Between Shallow Copy and Deep Copy

| Shallow Copy                               | Deep Copy                                 |
| ------------------------------------------ | ----------------------------------------- |
| Copies only the first level                | Copies all nested levels                  |
| Nested objects share references            | Nested objects are independently copied   |
| Changes to nested data affect the original | Changes do not affect the original        |
| Faster and simpler                         | More expensive but completely independent |

---

# Memory Concept

### Shallow Copy

```text id="e0sxot"
Original
    │
    └── address ─────────┐
                          │
                          ▼
                    { city: "Delhi" }

Copy
    │
    └─────────────────────┘
```

Both objects reference the same nested object.

---

### Deep Copy

```text id="o90n8r"
Original
    │
    ▼
{ city: "Delhi" }

Copy
    │
    ▼
{ city: "Delhi" }
```

Each object has its own independent nested structure.

---

# Interview Questions Covered

* What is a Shallow Copy?
* What is a Deep Copy?
* What is the difference between Deep Copy and Shallow Copy?
* Why are nested objects shared in a shallow copy?
* Why should `JSON.parse(JSON.stringify())` not always be used?
* How can you implement a recursive deep clone function?

---

# Conclusion

Understanding deep and shallow copying is essential for working with complex JavaScript objects and state management in modern frameworks like React. Choosing the correct copying technique helps prevent unintended side effects and improves code reliability and maintainability.
