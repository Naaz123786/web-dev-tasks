/*
=========================================================
Topic : Event Bubbling
=========================================================

THEORY

When an event occurs on an element,
the event does not stay there.

It travels through the DOM.

By default JavaScript follows:

Event Bubbling

---------------------------------------------------------

Bubbling Direction

Target Element

↓

Parent

↓

Grand Parent

↓

Document

---------------------------------------------------------

Example

Button Click

↓

div

↓

body

↓

html

↓

document

=========================================================
*/


// ======================================
// Example HTML
// ======================================

/*

<div id="parent">

    <button id="child">

        Click Me

    </button>

</div>

*/


// ======================================
// Example 1
// Basic Bubbling
// ======================================

const parent = document.querySelector(

    "#parent"

);

const child = document.querySelector(

    "#child"

);

parent.addEventListener(

    "click",

    () => {

        console.log(

            "Parent Clicked"

        );

    }

);

child.addEventListener(

    "click",

    () => {

        console.log(

            "Child Clicked"

        );

    }

);


/*

Click Button

Output

Child Clicked

Parent Clicked

*/


// ======================================
// Example 2
// Multiple Levels
// ======================================

document.body.addEventListener(

    "click",

    () => {

        console.log(

            "Body Clicked"

        );

    }

);


/*

Button Click

↓

Child

↓

Parent

↓

Body

*/


// ======================================
// Example 3
// event.target
// ======================================

parent.addEventListener(

    "click",

    (event) => {

        console.log(

            event.target

        );

    }

);


/*

Returns

Actual clicked element

*/


// ======================================
// Example 4
// currentTarget
// ======================================

parent.addEventListener(

    "click",

    (event) => {

        console.log(

            event.currentTarget

        );

    }

);


/*

Returns

Element currently handling event

*/


// ======================================
// Example 5
// Difference
// ======================================

child.addEventListener(

    "click",

    (event) => {

        console.log(

            "Target:",

            event.target

        );

        console.log(

            "Current:",

            event.currentTarget

        );

    }

);




// ======================================
// Example 6
// stopPropagation()
// ======================================

child.addEventListener(

    "click",

    (event) => {

        event.stopPropagation();

        console.log(

            "Propagation Stopped"

        );

    }

);


/*

Only Child Executes

Parent never executes

*/


// ======================================
// Example 7
// Real Example
// ======================================

document.addEventListener(

    "click",

    (event) => {

        console.log(

            "Document Click"

        );

    }

);


/*

Without stopPropagation

Button

↓

Parent

↓

Body

↓

Document

*/




/*

==================================================

Expected Output

==================================================

Example 1

Child Clicked

Parent Clicked

--------------------------------

Example 2

Child

Parent

Body

--------------------------------

Example 3

button

--------------------------------

Example 4

parent

--------------------------------

Example 5

Target: button

Current: button

--------------------------------

Example 6

Propagation Stopped

--------------------------------

Example 7

Document Click

==================================================

Event Bubbling Flow

==================================================

Button

↓

Parent

↓

Body

↓

HTML

↓

Document

==================================================

event.target

==================================================

Actual clicked element

==================================================

event.currentTarget

==================================================

Current handler element

==================================================

Interview Notes

✔ Bubbling is the default event flow.

✔ Events travel upward.

✔ event.target is the clicked element.

✔ event.currentTarget is the listener owner.

✔ stopPropagation() stops bubbling.

✔ Most DOM events bubble.

==================================================

Interview Questions

Q1. What is Event Bubbling?

Answer:

Event Bubbling is the process where an event
moves from the target element upward through
its ancestors.

------------------------------------------------

Q2. What is the default event flow?

Answer:

Bubbling.

------------------------------------------------

Q3. Difference between target and
currentTarget?

Answer:

target

↓

Actual clicked element

------------------------

currentTarget

↓

Element handling event

------------------------------------------------

Q4. What does stopPropagation() do?

Answer:

It prevents the event from moving further
through the DOM tree.

------------------------------------------------

Q5. Why is Event Bubbling useful?

Answer:

It enables techniques such as Event Delegation.

==================================================

*/