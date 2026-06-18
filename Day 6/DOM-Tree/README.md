# DOM Tree in JavaScript

## Overview

The DOM (Document Object Model) is a tree-like representation of an HTML document created by the browser. Every HTML element, attribute, and piece of text becomes a node in this tree structure.

JavaScript interacts with web pages through the DOM. Understanding the DOM Tree is essential for manipulating elements, handling events, updating content, and building interactive web applications.

This module covers DOM structure, node relationships, and DOM navigation techniques.

---

# Topics Covered

- Document Object Model (DOM)
- DOM Tree Structure
- Parent Nodes
- Child Nodes
- Sibling Nodes
- DOM Navigation
- Element Selection
- Traversing the DOM
- DOM Relationships
- closest()
- HTMLCollection

---

# Files Included

| File Name | Description |
|------------|-------------|
| `dom-tree-structure.js` | Explains the DOM tree structure, node relationships, and property lookup. |
| `dom-navigation.js` | Demonstrates DOM traversal using parent, child, sibling, and ancestor navigation methods. |

---

# Learning Objectives

After completing this module, you will be able to:

- Understand the DOM Tree.
- Explain node relationships.
- Traverse the DOM efficiently.
- Access parent, child, and sibling elements.
- Use DOM navigation APIs.
- Understand how browsers represent HTML internally.

---

# What is the DOM?

DOM stands for:

```text
Document Object Model
```

It is a programming interface created by the browser that represents an HTML document as a tree structure.

Example HTML:

```html
<html>
    <body>
        <h1>Hello</h1>
        <p>Welcome</p>
    </body>
</html>
```

DOM Tree:

```text
Document

↓

html

↓

body

↓

h1      p
```

JavaScript can access and manipulate any node in this tree.

---

# DOM Tree Structure

The browser parses HTML and creates a hierarchical structure.

Example:

```html
<div id="container">
    <h1>Title</h1>
    <p>Paragraph</p>
    <button>Click</button>
</div>
```

DOM Representation:

```text
div

↓

h1

p

button
```

Each element becomes a node.

---

# Parent Nodes

A Parent Node contains one or more child nodes.

Example:

```html
<div>
    <h1>Title</h1>
</div>
```

Relationship:

```text
div

↓

h1
```

Here:

```text
div → Parent
h1 → Child
```

---

# Child Nodes

Child nodes exist inside another element.

Example:

```html
<ul>
    <li>Item 1</li>
    <li>Item 2</li>
</ul>
```

Relationship:

```text
ul

↓

li

li
```

The `<li>` elements are children of `<ul>`.

---

# Sibling Nodes

Sibling nodes share the same parent.

Example:

```html
<div>
    <h1>Title</h1>
    <p>Paragraph</p>
</div>
```

Relationship:

```text
div

↓

h1      p
```

Both elements are siblings.

---

# DOM Navigation

DOM Navigation allows movement between nodes.

Common directions:

```text
Current Element

↑ Parent

↓ Child

← Previous Sibling

→ Next Sibling
```

---

# parentElement

Returns the parent element.

Example:

```javascript
heading.parentElement;
```

Output:

```html
<div id="container">
```

---

# children

Returns all child elements.

Example:

```javascript
container.children;
```

Output:

```javascript
HTMLCollection
```

---

# firstElementChild

Returns the first child element.

Example:

```javascript
container.firstElementChild;
```

Output:

```html
<h1>
```

---

# lastElementChild

Returns the last child element.

Example:

```javascript
container.lastElementChild;
```

Output:

```html
<button>
```

---

# nextElementSibling

Returns the next sibling element.

Example:

```javascript
heading.nextElementSibling;
```

Output:

```html
<p>
```

---

# previousElementSibling

Returns the previous sibling element.

Example:

```javascript
button.previousElementSibling;
```

Output:

```html
<p>
```

---

# closest()

Searches upward and returns the nearest matching ancestor.

Example:

```javascript
button.closest("#container");
```

Output:

```html
<div id="container">
```

---

# DOM Navigation Flow

Example:

```text
button

↓

parentElement

↓

container
```

Example:

```text
h1

↓

nextElementSibling

↓

p
```

---

# Node Relationships Summary

```text
Parent

↓

Children

↓

Siblings
```

Example:

```text
container

↓

h1

p

button
```

Relationships:

```text
container → Parent

h1, p, button → Children

h1, p, button → Siblings
```

---

# Real-World Applications

DOM Tree knowledge is used in:

- Dynamic Web Pages
- Form Validation
- Interactive Dashboards
- React Applications
- Event Handling
- Browser Extensions
- Single Page Applications (SPA)

---

# Key Concepts

- DOM represents HTML as a tree.
- Every HTML element becomes a node.
- Parent nodes contain child nodes.
- Sibling nodes share the same parent.
- DOM Navigation allows movement through the tree.
- JavaScript manipulates web pages through the DOM.

---

# Interview Questions Covered

- What is the DOM?
- What is a DOM Tree?
- What is a Parent Node?
- What is a Child Node?
- What are Sibling Nodes?
- What does parentElement return?
- What is the difference between children and childNodes?
- What does closest() do?
- How do you access the next sibling?
- How do you access the first child element?

---

# Conclusion

The DOM Tree is the foundation of browser-based JavaScript. Understanding how HTML is represented internally and how nodes are related allows developers to efficiently navigate, manipulate, and optimize web applications. Mastering DOM navigation and tree structures is essential for modern frontend development and technical interviews.