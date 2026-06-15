/*
=========================================================
Topic : Array Destructuring in JavaScript
=========================================================

THEORY

Array Destructuring is an ES6 feature that allows
us to extract values from an array and assign them
to variables in a simple and clean way.

Instead of writing

const numbers=[10,20,30];

const first=numbers[0];
const second=numbers[1];
const third=numbers[2];

We can simply write

const [first,second,third]=numbers;

---------------------------------------------------------

Advantages

✔ Cleaner code

✔ Easy to read

✔ Less repetitive

✔ Used frequently in React and modern JavaScript

=========================================================
*/


// ======================================
// Example 1
// Basic Array Destructuring
// ======================================

const numbers = [10,20,30];

const [first,second,third] = numbers;

console.log("First Value:");
console.log(first);

console.log("\nSecond Value:");
console.log(second);

console.log("\nThird Value:");
console.log(third);


// ======================================
// Example 2
// Skipping Values
// ======================================

const fruits = [

"Apple",

"Mango",

"Banana",

"Orange"

];

const [

fruit1,

,

fruit3,

fruit4

] = fruits;

console.log("\nSkipping Values");

console.log(fruit1);

console.log(fruit3);

console.log(fruit4);


// ======================================
// Example 3
// Default Values
// ======================================

const colors = [

"Red"

];

const [

color1,

color2="Blue",

color3="Green"

] = colors;

console.log("\nDefault Values");

console.log(color1);

console.log(color2);

console.log(color3);


// ======================================
// Example 4
// Rest Operator
// ======================================

const students=[

"Ali",

"Sara",

"John",

"David",

"Alex"

];

const [

student1,

student2,

...remainingStudents

]=students;

console.log("\nRest Operator");

console.log(student1);

console.log(student2);

console.log(remainingStudents);


// ======================================
// Example 5
// Swapping Variables
// ======================================

let a=100;

let b=200;

console.log("\nBefore Swapping");

console.log(a);

console.log(b);

[a,b]=[b,a];

console.log("\nAfter Swapping");

console.log(a);

console.log(b);


// ======================================
// Example 6
// Function Returning Array
// ======================================

function getCoordinates(){

return [

25.43,

81.84

];

}

const [

latitude,

longitude

]=getCoordinates();

console.log("\nCoordinates");

console.log(latitude);

console.log(longitude);



/*

==================================================

Expected Output

==================================================

First Value

10

Second Value

20

Third Value

30

--------------------------------

Skipping Values

Apple

Banana

Orange

--------------------------------

Default Values

Red

Blue

Green

--------------------------------

Rest Operator

Ali

Sara

["John","David","Alex"]

--------------------------------

Before Swapping

100

200

After Swapping

200

100

--------------------------------

Coordinates

25.43

81.84

==================================================

Interview Notes

✔ Array destructuring extracts values
based on position.

✔ Variable order matters.

✔ Values can be skipped using commas.

✔ Default values can be assigned.

✔ Rest operator (...) collects remaining values.

✔ Commonly used in React Hooks and APIs.

==================================================

Interview Questions

Q1. What is Array Destructuring?

Answer:

Array destructuring is a JavaScript feature
that extracts array elements into separate
variables based on their position.

--------------------------------------------

Q2. Can we skip elements?

Answer:

Yes.

Example

const arr=[10,20,30];

const [a,,c]=arr;

Result

a → 10

c → 30

--------------------------------------------

Q3. What is the Rest Operator?

Answer:

The Rest Operator (...) collects the remaining
elements into a new array.

Example

const arr=[1,2,3,4,5];

const [a,b,...rest]=arr;

Result

a → 1

b → 2

rest → [3,4,5]

==================================================

*/