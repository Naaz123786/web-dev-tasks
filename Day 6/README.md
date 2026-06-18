# Day 6 – DOM, Browser Rendering & Event System

## Overview

Day 6 focuses on understanding how browsers render web pages, how the DOM works internally, how events propagate through the DOM tree, and why Virtual DOM exists in React.

This module covers DOM Tree navigation, browser rendering internals, Reflow vs Repaint, Event Bubbling, Event Capturing, Event Delegation, Virtual DOM, and a practical interactive DOM application.

---

# Topics Covered

## DOM Tree

- DOM Structure
- Parent Nodes
- Child Nodes
- Sibling Nodes
- DOM Navigation
- DOM Traversal
- closest()
- HTMLCollection

---

## Browser Rendering

- HTML Parsing
- DOM Creation
- CSS Parsing
- CSSOM
- Render Tree
- Layout
- Paint
- Composite
- GPU Rendering

---

## Reflow & Repaint

- Reflow
- Repaint
- Layout Calculation
- Forced Reflow
- Rendering Cost
- Performance Optimization

---

## Event System

- Event Propagation
- Event Bubbling
- Event Capturing
- Event Delegation
- event.target
- event.currentTarget
- stopPropagation()

---

## Virtual DOM

- Real DOM
- Virtual DOM
- Diffing
- Reconciliation
- React Rendering Flow
- DOM Optimization

---

## DOM Project

- Interactive Todo Application
- Dynamic DOM Updates
- Event Delegation
- Add Tasks
- Delete Tasks
- Complete Tasks

---

# Folder Structure

```text
Day-6/
│
├── DOM-Tree/
│   ├── dom-tree-structure.js
│   ├── dom-navigation.js
│   └── README.md
│
├── Rendering/
│   ├── browser-rendering-pipeline.js
│   ├── reflow-vs-repaint.js
│   └── README.md
│
├── Event-System/
│   ├── event-bubbling.js
│   ├── event-capturing.js
│   ├── event-delegation.js
│   └── README.md
│
├── Virtual-DOM/
│   ├── real-dom-vs-virtual-dom.js
│   └── README.md
│
├── DOM-Project/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── README.md
│
└── README.md
```

---

# Hands-on Tasks Completed

## Task 1: Build a Fully Interactive DOM App

Implemented:

- Add New Tasks
- Delete Tasks
- Mark Tasks as Completed
- Dynamic DOM Manipulation
- Event Delegation

Concepts Practiced:

- DOM Manipulation
- Event Handling
- Dynamic Element Creation

---

## Task 2: Implement Event Delegation

Implemented:

- Single Parent Event Listener
- Dynamic Child Handling
- Delete Button Actions
- Performance Optimization

Concepts Practiced:

- Event Bubbling
- Event Delegation
- event.target

---

# Learning Objectives

After completing Day 6, you will be able to:

- Understand DOM Tree structures.
- Navigate DOM elements efficiently.
- Explain the Browser Rendering Pipeline.
- Differentiate Reflow and Repaint.
- Optimize DOM performance.
- Understand Event Bubbling and Capturing.
- Implement Event Delegation.
- Explain Virtual DOM and React rendering.
- Build interactive web applications using DOM APIs.

---

# DOM Tree Structure

HTML Example:

```html
<body>
    <h1>Hello</h1>
    <p>Welcome</p>
</body>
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

The browser converts HTML into a tree structure that JavaScript can manipulate.

---

# Browser Rendering Pipeline

```text
HTML

↓

DOM

↓

CSS

↓

CSSOM

↓

Render Tree

↓

Layout

↓

Paint

↓

Composite

↓

Screen
```

The browser performs all these steps before displaying content.

---

# Reflow vs Repaint

## Reflow

Occurs when layout changes.

Examples:

- Width Change
- Height Change
- Margin Change
- Adding Elements
- Removing Elements

```text
Layout

↓

Paint

↓

Composite
```

---

## Repaint

Occurs when appearance changes but layout remains the same.

Examples:

- Color Change
- Background Change
- Border Color Change

```text
Paint

↓

Composite
```

---

# Event Propagation

Complete event flow:

```text
Capturing

↓

Target

↓

Bubbling
```

---

# Event Bubbling

Default event behavior.

```text
Button

↓

Parent

↓

Body

↓

Document
```

Events move upward.

---

# Event Capturing

Capturing moves downward.

```text
Document

↓

Body

↓

Parent

↓

Button
```

Enabled using:

```javascript
addEventListener(
    "click",
    handler,
    true
);
```

---

# Event Delegation

Instead of:

```javascript
button1.addEventListener();

button2.addEventListener();

button3.addEventListener();
```

Use:

```javascript
parent.addEventListener();
```

Benefits:

- Better Performance
- Less Memory Usage
- Dynamic Element Support

---

# Virtual DOM

Virtual DOM is a lightweight JavaScript representation of the Real DOM.

Workflow:

```text
State Change

↓

Virtual DOM

↓

Diffing

↓

Reconciliation

↓

Real DOM Update
```

React uses this approach to improve rendering efficiency.

---

# Interactive DOM Project Features

### Add Task

```text
Input

↓

Add Button

↓

Task Added
```

---

### Complete Task

```text
Click Task

↓

completed Class Added

↓

Line Through Effect
```

---

### Delete Task

```text
Delete Button

↓

Task Removed
```

---

### Event Delegation

```text
Single Listener

↓

All Tasks Handled

↓

Dynamic Support
```

---

# Checkpoint

## Why is DOM Manipulation Expensive?

DOM manipulation is expensive because every update may trigger browser rendering work.

Process:

```text
DOM Update

↓

Style Calculation

↓

Layout (Reflow)

↓

Paint (Repaint)

↓

Composite

↓

Screen Update
```

Frequent DOM updates can significantly reduce performance.

---

# Performance Optimization Techniques

### Minimize DOM Updates

Avoid unnecessary DOM changes.

---

### Batch Changes

Group updates together.

```javascript
element.style.width = "100px";
element.style.height = "100px";
element.style.margin = "10px";
```

---

### Use Event Delegation

Reduce multiple listeners.

---

### Prefer Transform & Opacity

```javascript
transform
opacity
```

These often avoid layout recalculation.

---

# Key Concepts Learned

- DOM Tree
- DOM Navigation
- Browser Rendering Pipeline
- CSSOM
- Render Tree
- Reflow
- Repaint
- Event Propagation
- Event Bubbling
- Event Capturing
- Event Delegation
- Virtual DOM
- Diffing
- Reconciliation
- Interactive DOM Development

---

# Interview Questions Covered

- What is the DOM?
- What is a DOM Tree?
- What is DOM Navigation?
- What is CSSOM?
- What is a Render Tree?
- What is Reflow?
- What is Repaint?
- Which is more expensive?
- What is Event Bubbling?
- What is Event Capturing?
- What is Event Delegation?
- What is event.target?
- What is event.currentTarget?
- What is Virtual DOM?
- What is Diffing?
- What is Reconciliation?
- Why is DOM manipulation expensive?

---

# Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- DOM APIs
- Browser Events

---

# Conclusion

Day 6 provides a deep understanding of how browsers work internally, how JavaScript interacts with the DOM, how events propagate through the DOM tree, and how React optimizes rendering through the Virtual DOM. These concepts form the foundation of modern frontend development and are frequently asked in JavaScript and React interviews.