/*
=========================================================
Topic : DOM Navigation
=========================================================

THEORY

DOM Navigation means moving from one node
to another node inside the DOM Tree.

JavaScript provides properties to move between:

✔ Parent Elements
✔ Child Elements
✔ Sibling Elements

---------------------------------------------------------

Example HTML

<body>

    <div id="container">

        <h1>Title</h1>

        <p>Paragraph</p>

        <button>Click</button>

    </div>

</body>

=========================================================
*/


// ======================================
// Select Elements
// ======================================

const container = document.querySelector(

    "#container"

);

const heading = document.querySelector(

    "h1"

);

const paragraph = document.querySelector(

    "p"

);

const button = document.querySelector(

    "button"

);




// ======================================
// Example 1
// parentElement
// ======================================

console.log("Example 1");

console.log(

    heading.parentElement

);


/*
Output

<div id="container">
*/




// ======================================
// Example 2
// children
// ======================================

console.log("\nExample 2");

console.log(

    container.children

);


/*
HTMLCollection
*/




// ======================================
// Example 3
// firstElementChild
// ======================================

console.log("\nExample 3");

console.log(

    container.firstElementChild

);


/*
<h1>
*/




// ======================================
// Example 4
// lastElementChild
// ======================================

console.log("\nExample 4");

console.log(

    container.lastElementChild

);


/*
<button>
*/




// ======================================
// Example 5
// nextElementSibling
// ======================================

console.log("\nExample 5");

console.log(

    heading.nextElementSibling

);


/*
<p>
*/




// ======================================
// Example 6
// previousElementSibling
// ======================================

console.log("\nExample 6");

console.log(

    button.previousElementSibling

);


/*
<p>
*/




// ======================================
// Example 7
// closest()
// ======================================

console.log("\nExample 7");

console.log(

    button.closest("#container")

);


/*
Returns nearest matching ancestor.
*/




// ======================================
// Example 8
// Child Count
// ======================================

console.log("\nExample 8");

console.log(

    container.childElementCount

);




// ======================================
// Example 9
// Iterate Children
// ======================================

console.log("\nExample 9");

for(

    const child

    of

    container.children

){

    console.log(child);

}




/*

==================================================

Expected HTML

==================================================

<div id="container">

    <h1>Title</h1>

    <p>Paragraph</p>

    <button>Click</button>

</div>

==================================================

DOM Structure

==================================================

container

↓

h1

p

button

==================================================

Expected Output

==================================================

Example 1

<div id="container">

--------------------------------

Example 2

HTMLCollection(3)

--------------------------------

Example 3

<h1>

--------------------------------

Example 4

<button>

--------------------------------

Example 5

<p>

--------------------------------

Example 6

<p>

--------------------------------

Example 7

<div id="container">

--------------------------------

Example 8

3

--------------------------------

Example 9

h1

p

button

==================================================

Navigation Flow

button

↓

parentElement

↓

container

--------------------------

button

↓

previousElementSibling

↓

p

==================================================

Interview Notes

✔ parentElement moves upward.

✔ children returns element children.

✔ firstElementChild gets first child.

✔ lastElementChild gets last child.

✔ nextElementSibling moves forward.

✔ previousElementSibling moves backward.

✔ closest() finds nearest matching ancestor.

==================================================

Interview Questions

Q1. What is DOM Navigation?

Answer:

DOM Navigation is the process of moving
between nodes in the DOM Tree.

------------------------------------------------

Q2. Difference between parentNode and
parentElement?

Answer:

parentElement returns only element nodes.

parentNode may return non-element nodes.

------------------------------------------------

Q3. What does closest() do?

Answer:

closest() searches upward and returns the
nearest ancestor matching a selector.

------------------------------------------------

Q4. How do you get all child elements?

Answer:

Using:

element.children

------------------------------------------------

Q5. How do you move to the next sibling?

Answer:

Using:

nextElementSibling

==================================================

*/