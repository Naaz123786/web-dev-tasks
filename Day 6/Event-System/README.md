# Event System in JavaScript

## Overview

The Event System is one of the most important parts of web development. It allows JavaScript to respond to user interactions such as clicks, keyboard input, mouse movement, form submissions, and more.

This module covers how events travel through the DOM, the difference between Event Bubbling and Event Capturing, and how Event Delegation improves performance and simplifies event management.

---

# Topics Covered

- Event Propagation
- Event Bubbling
- Event Capturing
- Event Target
- Current Target
- stopPropagation()
- Event Delegation
- Dynamic Elements
- Performance Optimization

---

# Files Included

| File Name | Description |
|------------|-------------|
| `event-bubbling.js` | Explains Event Bubbling, propagation flow, event.target, and stopPropagation(). |
| `event-capturing.js` | Explains Event Capturing, capture phase, and propagation order. |
| `event-delegation.js` | Demonstrates Event Delegation using a single listener for multiple child elements. |

---

# Learning Objectives

After completing this module, you will be able to:

- Understand how events propagate.
- Explain Event Bubbling.
- Explain Event Capturing.
- Differentiate between target and currentTarget.
- Stop event propagation when needed.
- Implement Event Delegation.
- Optimize event handling performance.

---

# What is an Event?

An event is an action that occurs in the browser.

Examples:

- Mouse Click
- Double Click
- Key Press
- Form Submission
- Scroll
- Mouse Movement

Example:

```javascript
button.addEventListener("click", () => {

    console.log("Clicked");

});
```

---

# Event Propagation

When an event occurs, it travels through the DOM.

The complete flow consists of:

```text
Capturing Phase

↓

Target Phase

↓

Bubbling Phase
```

---

# Event Flow

Example DOM:

```html
<div id="parent">

    <button id="child">

        Click Me

    </button>

</div>
```

Flow:

```text
Document

↓

HTML

↓

Body

↓

Parent

↓

Button

(Target)

↓

Parent

↓

Body

↓

HTML

↓

Document
```

---

# Event Bubbling

Event Bubbling is the default event behavior.

The event starts at the target element and moves upward.

Example:

```text
Button

↓

Parent

↓

Body

↓

Document
```

Example:

```javascript
parent.addEventListener("click", () => {

    console.log("Parent");

});

button.addEventListener("click", () => {

    console.log("Button");

});
```

Output:

```text
Button

Parent
```

---

# Event Capturing

Event Capturing is the opposite of bubbling.

The event starts from the root and moves toward the target.

Example:

```text
Document

↓

HTML

↓

Body

↓

Parent

↓

Button
```

Enable Capturing:

```javascript
parent.addEventListener(

    "click",

    handler,

    true

);
```

Or:

```javascript
parent.addEventListener(

    "click",

    handler,

    {

        capture:true

    }

);
```

---

# Bubbling vs Capturing

| Bubbling | Capturing |
|-----------|------------|
| Target → Root | Root → Target |
| Default Behavior | Must Be Enabled |
| Most Common | Less Common |

---

# event.target

Returns the actual element that triggered the event.

Example:

```javascript
parent.addEventListener(

    "click",

    (event) => {

        console.log(event.target);

    }

);
```

If the button is clicked:

```html
<button>
```

will be returned.

---

# event.currentTarget

Returns the element currently handling the event.

Example:

```javascript
parent.addEventListener(

    "click",

    (event) => {

        console.log(event.currentTarget);

    }

);
```

Returns:

```html
<div id="parent">
```

---

# target vs currentTarget

Example:

```text
Clicked Element

↓

target

----------------

Listener Element

↓

currentTarget
```

---

# stopPropagation()

Stops the event from continuing through the DOM.

Example:

```javascript
button.addEventListener(

    "click",

    (event) => {

        event.stopPropagation();

    }

);
```

Parent listeners will not execute.

---

# Event Delegation

Event Delegation is a technique where a single listener is attached to a parent element instead of attaching listeners to every child.

Instead of:

```javascript
button1.addEventListener(...)

button2.addEventListener(...)

button3.addEventListener(...)
```

Use:

```javascript
parent.addEventListener(...);
```

---

# How Event Delegation Works

Delegation relies on:

```text
Event Bubbling
```

Flow:

```text
Child Click

↓

Bubble Up

↓

Parent Listener

↓

event.target

↓

Action
```

---

# Event Delegation Example

```javascript
todoList.addEventListener(

    "click",

    (event) => {

        if(

            event.target.classList.contains(

                "delete"

            )

        ){

            event.target.closest("li").remove();

        }

    }

);
```

---

# Benefits of Event Delegation

### Better Performance

One listener instead of many.

```text
1 Listener

↓

Multiple Elements
```

---

### Lower Memory Usage

Fewer event listeners consume less memory.

---

### Dynamic Element Support

New elements automatically work.

Example:

```javascript
const item = document.createElement("li");

todoList.appendChild(item);
```

No new listener is required.

---

# Real-World Applications

Event Delegation is commonly used in:

- Todo Applications
- Dynamic Lists
- Navigation Menus
- Data Tables
- Notifications
- Chat Applications
- Dashboards

---

# Event System Summary

```text
Capturing

↓

Target

↓

Bubbling
```

Most applications use:

```text
Bubbling

+

Delegation
```

---

# Key Concepts

- Events allow interaction with web pages.
- Events travel through the DOM.
- Bubbling moves upward.
- Capturing moves downward.
- target identifies the clicked element.
- currentTarget identifies the listener owner.
- stopPropagation() stops propagation.
- Event Delegation improves performance.
- Dynamic elements work naturally with Delegation.

---

# Interview Questions Covered

- What is Event Propagation?
- What is Event Bubbling?
- What is Event Capturing?
- Which phase occurs first?
- What is event.target?
- What is event.currentTarget?
- What does stopPropagation() do?
- What is Event Delegation?
- Why is Event Delegation useful?
- Why do dynamic elements work with Delegation?
- Which event feature makes Delegation possible?

---

# Conclusion

The Event System is the foundation of interactive web applications. Understanding Event Bubbling, Event Capturing, and Event Delegation helps developers write efficient, scalable, and maintainable code. Event Delegation is especially important because it improves performance, reduces memory usage, and simplifies handling large numbers of dynamic elements.