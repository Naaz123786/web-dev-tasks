/*
=========================================================
Topic : Event Delegation
=========================================================

THEORY

Normally we attach an event listener
to every element.

Example

button1.addEventListener()

button2.addEventListener()

button3.addEventListener()

---------------------------------------------------------

Problem

Many listeners

↓

More memory

↓

Poor performance

---------------------------------------------------------

Solution

Event Delegation

Attach ONE listener to parent.

Use event.target to determine
which child triggered the event.

=========================================================
*/


// ======================================
// Example HTML
// ======================================

/*

<ul id="todoList">

    <li>

        Learn JavaScript

        <button class="delete">

            Delete

        </button>

    </li>

    <li>

        Learn DOM

        <button class="delete">

            Delete

        </button>

    </li>

</ul>

*/


// ======================================
// Example 1
// Basic Delegation
// ======================================

const todoList = document.querySelector(

    "#todoList"

);

todoList.addEventListener(

    "click",

    (event) => {

        console.log(

            event.target

        );

    }

);


/*
Click button

↓

event.target

returns clicked button
*/




// ======================================
// Example 2
// Delete Item
// ======================================

todoList.addEventListener(

    "click",

    (event) => {

        if(

            event.target.classList.contains(

                "delete"

            )

        ){

            const item =

            event.target.closest(

                "li"

            );

            item.remove();

        }

    }

);




// ======================================
// Example 3
// Identify Item Text
// ======================================

todoList.addEventListener(

    "click",

    (event) => {

        if(

            event.target.classList.contains(

                "delete"

            )

        ){

            const item =

            event.target.closest(

                "li"

            );

            console.log(

                item.textContent

            );

        }

    }

);




// ======================================
// Example 4
// Dynamic Element Support
// ======================================

const newItem =

document.createElement("li");

newItem.innerHTML =

`
Learn React

<button class="delete">

Delete

</button>
`;

todoList.appendChild(

    newItem

);


/*

No new listener required.

Delegation still works.

*/




// ======================================
// Example 5
// Mark Completed
// ======================================

todoList.addEventListener(

    "click",

    (event) => {

        if(

            event.target.tagName ===

            "LI"

        ){

            event.target.classList.toggle(

                "completed"

            );

        }

    }

);




// ======================================
// Example 6
// Single Listener
// ======================================

todoList.addEventListener(

    "click",

    (event) => {

        console.log(

            "Single Listener"

        );

    }

);


/*

Handles

✔ Delete

✔ Complete

✔ Future Items

*/




// ======================================
// Example 7
// Menu Delegation
// ======================================

const menu = document.querySelector(

    "#menu"

);

menu.addEventListener(

    "click",

    (event) => {

        if(

            event.target.matches(

                ".menu-item"

            )

        ){

            console.log(

                event.target.textContent

            );

        }

    }

);




/*

==================================================

Expected Output

==================================================

Example 1

Clicked Button

--------------------------------

Example 2

List Item Removed

--------------------------------

Example 3

Learn JavaScript

--------------------------------

Example 4

Dynamic Item Works

--------------------------------

Example 5

completed class toggled

--------------------------------

Example 6

Single Listener

--------------------------------

Example 7

Menu Item Name

==================================================

Without Delegation

==================================================

Button 1

↓

Listener

Button 2

↓

Listener

Button 3

↓

Listener

Button 4

↓

Listener

==================================================

With Delegation

==================================================

Parent

↓

Single Listener

↓

All Children

==================================================

Delegation Flow

==================================================

Child Click

↓

Bubble

↓

Parent Listener

↓

event.target

↓

Action

==================================================

Interview Notes

✔ Event Delegation uses Bubbling.

✔ One listener handles many elements.

✔ event.target identifies clicked child.

✔ Dynamic elements automatically work.

✔ Better performance and memory usage.

✔ Common in Todo Apps and Tables.

==================================================

Interview Questions

Q1. What is Event Delegation?

Answer:

Event Delegation is a technique where a single
event listener is attached to a parent element
to handle events from its children.

------------------------------------------------

Q2. Why use Event Delegation?

Answer:

To improve performance and reduce the number
of event listeners.

------------------------------------------------

Q3. Which event feature makes Delegation possible?

Answer:

Event Bubbling.

------------------------------------------------

Q4. Why do dynamic elements work automatically?

Answer:

Because the listener exists on the parent,
not on individual child elements.

------------------------------------------------

Q5. What is event.target used for?

Answer:

event.target identifies the actual element
that triggered the event.

==================================================

*/