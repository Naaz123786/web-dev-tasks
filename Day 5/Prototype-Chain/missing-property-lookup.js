/*
=========================================================
Topic : What Happens When Accessing a Missing Property?
=========================================================

THEORY

When JavaScript tries to access a property that
does not exist in an object, it does NOT immediately
return undefined.

Instead, JavaScript performs a lookup process.

This process is called:

Property Lookup

or

Prototype Chain Resolution

---------------------------------------------------------

Example

const user = {

name:"Ali"

};

user.age

JavaScript performs:

user

↓

Prototype

↓

Object.prototype

↓

null

↓

undefined

---------------------------------------------------------

Important

undefined does NOT mean the property exists.

It means JavaScript searched the entire
Prototype Chain and could not find it.

=========================================================
*/


// ======================================
// Example 1
// Missing Property
// ======================================

const user = {

    name:"Naznin"

};

console.log("Example 1");

console.log(user.age);


/*
Lookup

user

↓

name

✔ Found

age

✘ Not Found

↓

Object.prototype

✘ Not Found

↓

null

↓

undefined
*/


// ======================================
// Example 2
// Existing Property
// ======================================

console.log("\nExample 2");

console.log(user.name);


/*
Found immediately

No Prototype Lookup Required
*/


// ======================================
// Example 3
// Built-in Method Lookup
// ======================================

console.log("\nExample 3");

console.log(user.toString());


/*
user

↓

toString ?

Not Found

↓

Object.prototype

↓

Found

*/


// ======================================
// Example 4
// Multi-Level Prototype Chain
// ======================================

const grandParent = {

    country:"India"

};

const parent = {

    state:"West Bengal"

};

const child = {

    city:"Kolkata"

};

Object.setPrototypeOf(

    parent,

    grandParent

);

Object.setPrototypeOf(

    child,

    parent

);

console.log("\nExample 4");

console.log(child.city);

console.log(child.state);

console.log(child.country);


/*
city

Found in child

state

Found in parent

country

Found in grandParent
*/


// ======================================
// Example 5
// Missing Property in Chain
// ======================================

console.log("\nExample 5");

console.log(child.pincode);


/*
Search Flow

child

↓

parent

↓

grandParent

↓

Object.prototype

↓

null

↓

undefined
*/


// ======================================
// Example 6
// hasOwnProperty
// ======================================

console.log("\nExample 6");

console.log(

child.hasOwnProperty(

"city"

)

);

console.log(

child.hasOwnProperty(

"country"

)

);


/*
city

true

country

false

because country belongs to prototype
*/


// ======================================
// Example 7
// in Operator
// ======================================

console.log("\nExample 7");

console.log(

"city" in child

);

console.log(

"country" in child

);

console.log(

"salary" in child

);


/*
in

checks the entire prototype chain

=========================================================
Expected Output
=========================================================

Example 1

undefined

--------------------------------

Example 2

Naznin

--------------------------------

Example 3

[object Object]

--------------------------------

Example 4

Kolkata

West Bengal

India

--------------------------------

Example 5

undefined

--------------------------------

Example 6

true

false

--------------------------------

Example 7

true

true

false

==================================================

Lookup Flow

child.country

↓

child

↓

parent

↓

grandParent

↓

Found

==================================================

Missing Property Flow

child.salary

↓

child

↓

parent

↓

grandParent

↓

Object.prototype

↓

null

↓

undefined

==================================================

Interview Notes

✔ Missing properties return undefined.

✔ JavaScript searches the entire prototype chain.

✔ Lookup starts from the current object.

✔ Lookup ends at null.

✔ hasOwnProperty() checks only own properties.

✔ in operator checks own + inherited properties.

==================================================

Interview Questions

Q1. What happens when a property is missing?

Answer:

JavaScript searches the current object and then
continues searching through the prototype chain.

If the property is not found anywhere,
undefined is returned.

------------------------------------------------

Q2. Why does undefined occur?

Answer:

Because JavaScript completed the entire lookup
process and could not find the property.

------------------------------------------------

Q3. Difference between

hasOwnProperty()

and

in

?

Answer:

hasOwnProperty()

checks only the object's own properties.

--------------------------

in

checks both own properties and inherited
prototype properties.

------------------------------------------------

Q4. Does JavaScript stop searching after finding
the property?

Answer:

Yes.

As soon as the property is found,
the lookup process stops.

==================================================

*/