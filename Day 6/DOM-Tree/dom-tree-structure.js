/*
=========================================================
Topic : DOM Tree Structure
=========================================================

THEORY

DOM stands for:

Document Object Model

The browser converts HTML into a tree-like
structure called the DOM Tree.

JavaScript uses this DOM Tree to access,
modify, create and remove elements.

---------------------------------------------------------

Example HTML

<html>

    <body>

        <h1>Hello</h1>

        <p>Welcome</p>

    </body>

</html>

---------------------------------------------------------

DOM Tree

Document

↓

html

↓

body

↓

h1      p

---------------------------------------------------------

Important Terms

Parent Node

A node containing other nodes.

Child Node

A node inside another node.

Sibling Node

Nodes sharing the same parent.

=========================================================
*/


// ======================================
// Example 1
// Select Element
// ======================================

const heading = document.querySelector("h1");

console.log("Example 1");

console.log(heading);


/*
Returns

<h1>Hello</h1>
*/



// ======================================
// Example 2
// Parent Element
// ======================================

const paragraph = document.querySelector("p");

console.log("\nExample 2");

console.log(

    paragraph.parentElement

);


/*
Output

<body>
*/


// ======================================
// Example 3
// Children
// ======================================

const body = document.body;

console.log("\nExample 3");

console.log(

    body.children

);


/*
HTMLCollection
*/



// ======================================
// Example 4
// First Child
// ======================================

console.log("\nExample 4");

console.log(

    body.firstElementChild

);




// ======================================
// Example 5
// Last Child
// ======================================

console.log("\nExample 5");

console.log(

    body.lastElementChild

);




// ======================================
// Example 6
// Next Sibling
// ======================================

const h1 = document.querySelector("h1");

console.log("\nExample 6");

console.log(

    h1.nextElementSibling

);




// ======================================
// Example 7
// Previous Sibling
// ======================================

const p = document.querySelector("p");

console.log("\nExample 7");

console.log(

    p.previousElementSibling

);




/*

==================================================

Expected HTML

==================================================

<body>

    <h1>Hello</h1>

    <p>Welcome</p>

</body>

==================================================

Expected Output

==================================================

Example 1

<h1>Hello</h1>

--------------------------------

Example 2

<body>

--------------------------------

Example 3

HTMLCollection

--------------------------------

Example 4

<h1>Hello</h1>

--------------------------------

Example 5

<p>Welcome</p>

--------------------------------

Example 6

<p>Welcome</p>

--------------------------------

Example 7

<h1>Hello</h1>

==================================================

DOM Tree

Document

↓

html

↓

body

↓

h1      p

==================================================

Node Relationships

body

↓

Children

h1

p

------------------------

h1 and p

↓

Siblings

==================================================

Interview Notes

✔ DOM is a tree structure.

✔ Browser creates DOM from HTML.

✔ Parent nodes contain child nodes.

✔ Child nodes exist inside parents.

✔ Sibling nodes share the same parent.

✔ JavaScript manipulates the DOM through APIs.

==================================================

Interview Questions

Q1. What is DOM?

Answer:

DOM stands for Document Object Model.

It is a tree representation of an HTML document.

------------------------------------------------

Q2. Why is DOM needed?

Answer:

DOM allows JavaScript to access and modify
web page content dynamically.

------------------------------------------------

Q3. What is a Parent Node?

Answer:

A node that contains one or more child nodes.

------------------------------------------------

Q4. What are Sibling Nodes?

Answer:

Nodes that share the same parent node.

------------------------------------------------

Q5. What is the root of the DOM Tree?

Answer:

Document

==================================================

*/