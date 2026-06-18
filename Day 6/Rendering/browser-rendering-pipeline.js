/*
=========================================================
Topic : Browser Rendering Pipeline
=========================================================

THEORY

When a browser receives HTML, it does not
immediately display the page.

The browser performs multiple steps before
pixels appear on the screen.

This process is called:

Browser Rendering Pipeline

=========================================================

Pipeline

HTML

↓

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

=========================================================
*/


// ======================================
// Stage 1
// HTML Parsing
// ======================================

/*

Example HTML

<html>

    <body>

        <h1>Hello</h1>

    </body>

</html>

Browser reads HTML line by line.

Creates DOM Nodes.

*/




// ======================================
// Stage 2
// DOM Creation
// ======================================

/*

DOM Tree

Document

↓

html

↓

body

↓

h1

*/




// ======================================
// Stage 3
// CSS Parsing
// ======================================

/*

Example CSS

h1{

    color:red;

}

Browser creates:

CSSOM

CSS Object Model

*/




// ======================================
// Stage 4
// CSSOM Creation
// ======================================

/*

CSSOM

↓

h1

↓

color:red

*/




// ======================================
// Stage 5
// Render Tree
// ======================================

/*

DOM

+

CSSOM

↓

Render Tree

Only visible elements appear.

display:none

elements are excluded.

*/




// ======================================
// Stage 6
// Layout
// ======================================

/*

Browser calculates:

✔ Width

✔ Height

✔ Position

✔ Margins

✔ Padding

Every visible element gets coordinates.

*/




// ======================================
// Stage 7
// Paint
// ======================================

/*

Browser paints pixels.

Examples

✔ Text

✔ Colors

✔ Borders

✔ Shadows

✔ Images

*/




// ======================================
// Stage 8
// Composite
// ======================================

/*

Layers combined together.

GPU may assist.

Final frame displayed.

*/




// ======================================
// Example 1
// DOM Change
// ======================================

const heading = document.querySelector(

    "h1"

);

heading.textContent = "Updated";

/*

DOM Updated

↓

Render Tree Update

↓

Paint

*/




// ======================================
// Example 2
// Layout Change
// ======================================

heading.style.width = "300px";

/*

Layout Change

↓

Layout

↓

Paint

↓

Composite

*/




// ======================================
// Example 3
// Color Change
// ======================================

heading.style.color = "blue";

/*

No Layout Change

↓

Paint

↓

Composite

*/




// ======================================
// Example 4
// display:none
// ======================================

heading.style.display = "none";

/*

Render Tree Updated

↓

Layout

↓

Paint

*/




// ======================================
// Example 5
// Visibility Hidden
// ======================================

heading.style.visibility = "hidden";

/*

Still occupies layout space

↓

Paint

*/




// ======================================
// Example 6
// Transform
// ======================================

heading.style.transform =

"translateX(100px)";

/*

Often GPU Accelerated

↓

Composite

Only

*/




// ======================================
// Example 7
// Opacity
// ======================================

heading.style.opacity = "0.5";

/*

Often handled during compositing

No Layout

*/




/*

==================================================

Rendering Pipeline

==================================================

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

==================================================

DOM Change Example

==================================================

textContent Change

↓

Render Tree Update

↓

Paint

==================================================

Layout Change Example

==================================================

width

height

margin

padding

↓

Layout

↓

Paint

↓

Composite

==================================================

Paint Change Example

==================================================

color

background

border-color

↓

Paint

↓

Composite

==================================================

Composite Only

==================================================

transform

opacity

↓

Composite

==================================================

Performance Ranking

==================================================

Composite

✅ Fastest

-----------------------

Paint

⚠ Medium

-----------------------

Layout

❌ Expensive

==================================================

Interview Notes

✔ Browser creates DOM from HTML.

✔ Browser creates CSSOM from CSS.

✔ DOM + CSSOM = Render Tree.

✔ Layout calculates element positions.

✔ Paint draws pixels.

✔ Composite merges layers.

✔ Layout is expensive.

✔ Transform and opacity are optimized.

==================================================

Interview Questions

Q1. What is the Browser Rendering Pipeline?

Answer:

It is the sequence of steps used by the browser
to convert HTML, CSS, and JavaScript into pixels
displayed on the screen.

------------------------------------------------

Q2. What is CSSOM?

Answer:

CSSOM stands for CSS Object Model.

It represents parsed CSS rules.

------------------------------------------------

Q3. What is a Render Tree?

Answer:

A Render Tree combines DOM and CSSOM and
contains only visible elements.

------------------------------------------------

Q4. Which step is most expensive?

Answer:

Layout (Reflow)

because positions and dimensions must be
recalculated.

------------------------------------------------

Q5. Why are transform and opacity preferred
for animations?

Answer:

Because they often skip Layout and Paint and
can be handled in the Composite stage.

==================================================

*/