/*
=========================================================
Topic : Event Capturing
=========================================================

THEORY

Event Capturing is the first phase of event
propagation.

Instead of moving upward,

the event moves downward.

---------------------------------------------------------

Capturing Direction

Document

↓

HTML

↓

Body

↓

Parent

↓

Target

---------------------------------------------------------

Default Behavior

JavaScript uses Bubbling by default.

To enable Capturing:

addEventListener(

    "click",

    handler,

    true

)

or

{

    capture:true

}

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


const parent = document.querySelector(

    "#parent"

);

const child = document.querySelector(

    "#child"

);




// ======================================
// Example 1
// Capturing Listener
// ======================================

parent.addEventListener(

    "click",

    () => {

        console.log(

            "Parent Capture"

        );

    },

    true

);

child.addEventListener(

    "click",

    () => {

        console.log(

            "Child Capture"

        );

    },

    true

);


/*

Output

Parent Capture

Child Capture

*/




// ======================================
// Example 2
// Body Capture
// ======================================

document.body.addEventListener(

    "click",

    () => {

        console.log(

            "Body Capture"

        );

    },

    true

);


/*

Body

↓

Parent

↓

Child

*/




// ======================================
// Example 3
// Capture Option Object
// ======================================

parent.addEventListener(

    "click",

    () => {

        console.log(

            "Capture Object"

        );

    },

    {

        capture:true

    }

);




// ======================================
// Example 4
// event.target
// ======================================

parent.addEventListener(

    "click",

    (event) => {

        console.log(

            event.target

        );

    },

    true

);


/*

Still returns clicked element

*/




// ======================================
// Example 5
// event.currentTarget
// ======================================

parent.addEventListener(

    "click",

    (event) => {

        console.log(

            event.currentTarget

        );

    },

    true

);




// ======================================
// Example 6
// stopPropagation
// ======================================

parent.addEventListener(

    "click",

    (event) => {

        event.stopPropagation();

        console.log(

            "Capture Stopped"

        );

    },

    true

);


/*

Capturing stops here

*/




// ======================================
// Example 7
// Capture + Bubble
// ======================================

parent.addEventListener(

    "click",

    () => {

        console.log(

            "Parent Bubble"

        );

    }

);

child.addEventListener(

    "click",

    () => {

        console.log(

            "Child Bubble"

        );

    }

);


/*

Order

Capture Phase

↓

Target

↓

Bubble Phase

*/




/*

==================================================

Expected Output

==================================================

Example 1

Parent Capture

Child Capture

--------------------------------

Example 2

Body Capture

Parent Capture

Child Capture

--------------------------------

Example 3

Capture Object

--------------------------------

Example 4

button

--------------------------------

Example 5

parent

--------------------------------

Example 6

Capture Stopped

--------------------------------

Example 7

Capture

↓

Target

↓

Bubble

==================================================

Full Event Flow

==================================================

Document

↓

HTML

↓

Body

↓

Parent

↓

Target

------------------------

Target

↓

Parent

↓

Body

↓

HTML

↓

Document

==================================================

Capture Phase

Top

↓

Down

==================================================

Bubble Phase

Bottom

↓

Up

==================================================

Interview Notes

✔ Capturing occurs before bubbling.

✔ Capturing moves downward.

✔ Bubbling moves upward.

✔ capture:true enables capturing.

✔ target remains unchanged.

✔ stopPropagation works in capture phase.

==================================================

Interview Questions

Q1. What is Event Capturing?

Answer:

Event Capturing is the phase where events move
from the root of the DOM down to the target.

------------------------------------------------

Q2. Is Capturing enabled by default?

Answer:

No.

Bubbling is the default behavior.

------------------------------------------------

Q3. How do you enable Capturing?

Answer:

Using:

addEventListener(
    event,
    handler,
    true
)

or

{
    capture:true
}

------------------------------------------------

Q4. Which happens first?

Answer:

Capturing

↓

Target

↓

Bubbling

------------------------------------------------

Q5. Difference between Bubbling and Capturing?

Answer:

Capturing

Root → Target

------------------------

Bubbling

Target → Root

==================================================

*/