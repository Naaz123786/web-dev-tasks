/*
=========================================================
Topic : Real DOM vs Virtual DOM
=========================================================

THEORY

DOM stands for:

Document Object Model

The browser converts HTML into a tree structure.

JavaScript directly manipulates this tree.

This is called:

Real DOM

---------------------------------------------------------

Problem

Frequent DOM updates are expensive.

Reason:

DOM Update

↓

Layout

↓

Paint

↓

Composite

---------------------------------------------------------

Solution

Virtual DOM

A lightweight JavaScript representation
of the Real DOM.

React uses Virtual DOM.

=========================================================
*/


// ======================================
// Example 1
// Real DOM Update
// ======================================

const heading = document.querySelector("h1");

heading.textContent = "Hello React";

/*

Real DOM updated directly

Browser may trigger:

↓

Paint

or

↓

Layout + Paint

*/




// ======================================
// Example 2
// Virtual DOM Concept
// ======================================

const virtualNode = {

    type: "h1",

    props: {

        children: "Hello React"

    }

};

console.log(

    virtualNode

);


/*

Lightweight JS Object

Not actual DOM

*/




// ======================================
// Example 3
// Old Virtual DOM
// ======================================

const oldTree = {

    type:"h1",

    text:"Hello"

};




// ======================================
// Example 4
// New Virtual DOM
// ======================================

const newTree = {

    type:"h1",

    text:"Hello React"

};




// ======================================
// Example 5
// Diffing
// ======================================

/*

Compare

Old Tree

↓

New Tree

Find Difference

Only text changed

*/




// ======================================
// Example 6
// Minimal Update
// ======================================

/*

Instead of rebuilding:

<div>

Entire DOM

</div>

React updates only:

textContent

*/




// ======================================
// Example 7
// React Rendering Flow
// ======================================

/*

State Change

↓

Virtual DOM Created

↓

Diffing

↓

Reconciliation

↓

Minimal Real DOM Update

*/




/*

==================================================

Real DOM

==================================================

HTML

↓

DOM Tree

↓

Direct Updates

↓

Layout

↓

Paint

==================================================

Virtual DOM

==================================================

State Change

↓

Virtual DOM

↓

Diffing

↓

Reconciliation

↓

Real DOM Update

==================================================

Diffing

==================================================

Old Virtual DOM

↓

Compare

↓

New Virtual DOM

↓

Find Differences

==================================================

Reconciliation

==================================================

Process of updating the Real DOM
using the minimum number of changes.

==================================================

Real DOM Problems

==================================================

✔ Expensive Updates

✔ Frequent Reflows

✔ Frequent Repaints

✔ Slow Large Updates

==================================================

Virtual DOM Benefits

==================================================

✔ Faster Updates

✔ Fewer DOM Operations

✔ Better Performance

✔ Efficient Rendering

==================================================

Interview Notes

✔ Real DOM is the actual browser DOM.

✔ Virtual DOM is a JavaScript representation.

✔ React uses Virtual DOM.

✔ Diffing finds changes.

✔ Reconciliation updates Real DOM.

✔ Virtual DOM reduces expensive DOM operations.

==================================================

Interview Questions

Q1. What is Real DOM?

Answer:

The actual DOM maintained by the browser.

------------------------------------------------

Q2. What is Virtual DOM?

Answer:

A lightweight JavaScript representation
of the Real DOM.

------------------------------------------------

Q3. Why is Real DOM slow?

Answer:

Because updates may trigger:

Layout

↓

Paint

↓

Composite

------------------------------------------------

Q4. What is Diffing?

Answer:

The process of comparing old and new
Virtual DOM trees.

------------------------------------------------

Q5. What is Reconciliation?

Answer:

The process of updating the Real DOM
with the minimum required changes.

------------------------------------------------

Q6. Does React avoid the Real DOM?

Answer:

No.

React still updates the Real DOM.

It simply does it more efficiently.

==================================================

*/