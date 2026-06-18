/*
=========================================================
Topic : Reflow vs Repaint
=========================================================

THEORY

Whenever the DOM changes, the browser may need
to update the page.

There are two major rendering operations:

1. Reflow (Layout)
2. Repaint (Paint)

---------------------------------------------------------

Reflow

Reflow occurs when the browser must recalculate
element positions and dimensions.

Examples:

✔ width change
✔ height change
✔ margin change
✔ padding change
✔ adding elements
✔ removing elements

Reflow is expensive.

---------------------------------------------------------

Repaint

Repaint occurs when the appearance changes but
the layout remains the same.

Examples:

✔ color change
✔ background-color change
✔ visibility change

Repaint is cheaper than Reflow.

=========================================================
*/


// ======================================
// Example 1
// Repaint Example
// ======================================

const box = document.querySelector("#box");

box.style.backgroundColor = "red";

/*

Layout remains same

↓

Only color changes

↓

Repaint

*/




// ======================================
// Example 2
// Reflow Example
// ======================================

box.style.width = "300px";

/*

Width changes

↓

Layout recalculated

↓

Reflow

↓

Repaint

*/




// ======================================
// Example 3
// Height Change
// ======================================

box.style.height = "200px";

/*

Reflow

↓

Repaint

*/




// ======================================
// Example 4
// Add Element
// ======================================

const div = document.createElement("div");

document.body.appendChild(div);

/*

New element inserted

↓

Layout recalculated

↓

Reflow

*/




// ======================================
// Example 5
// Remove Element
// ======================================

div.remove();

/*

Layout changes

↓

Reflow

*/




// ======================================
// Example 6
// Read Layout Property
// ======================================

console.log(

    box.offsetWidth

);

/*

Browser may force layout calculation

This is called:

Forced Reflow

*/




// ======================================
// Example 7
// Batch DOM Updates
// ======================================

box.style.width = "200px";

box.style.height = "200px";

box.style.margin = "20px";

/*

Better:

Group updates together

Avoid repeated layouts

*/




/*

==================================================

Expected HTML

==================================================

<div id="box"></div>

==================================================

Reflow Triggers

==================================================

width

height

padding

margin

font-size

adding elements

removing elements

==================================================

Repaint Triggers

==================================================

color

background-color

visibility

outline

==================================================

Rendering Pipeline

==================================================

DOM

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

==================================================

Performance Cost

==================================================

Reflow

❌ Expensive

Layout recalculation required

--------------------------------

Repaint

✅ Less Expensive

Only pixels updated

==================================================

Optimization Techniques

==================================================

✔ Minimize DOM changes

✔ Batch DOM updates

✔ Use CSS classes

✔ Avoid layout thrashing

✔ Use DocumentFragment

✔ Reduce forced reflows

==================================================

Interview Notes

✔ Reflow recalculates layout.

✔ Repaint redraws pixels.

✔ Reflow is more expensive.

✔ Reflow usually causes Repaint.

✔ DOM manipulation can trigger Reflow.

✔ Frequent layout changes hurt performance.

==================================================

Interview Questions

Q1. What is Reflow?

Answer:

Reflow is the process of recalculating the
position and size of elements after a layout
change.

------------------------------------------------

Q2. What is Repaint?

Answer:

Repaint updates an element's appearance
without changing layout.

------------------------------------------------

Q3. Which is more expensive?

Answer:

Reflow is more expensive than Repaint.

------------------------------------------------

Q4. Why is DOM manipulation expensive?

Answer:

Because DOM changes can trigger:

Layout Calculation

↓

Reflow

↓

Repaint

↓

Screen Update

------------------------------------------------

Q5. What is Forced Reflow?

Answer:

When JavaScript reads layout properties such as:

offsetWidth

offsetHeight

clientWidth

the browser may be forced to calculate layout
immediately.

==================================================

*/