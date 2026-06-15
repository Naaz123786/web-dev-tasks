/*
=========================================================
Topic : Custom Implementation of map()
=========================================================

THEORY

The map() method is used to transform each element
of an array and returns a NEW array.

It does NOT modify the original array.

Syntax

array.map(function(currentValue,index,array){

});

---------------------------------------------------------

Example

const numbers=[1,2,3];

const result=numbers.map(num=>num*2);

Output

[2,4,6]

---------------------------------------------------------

How map() Works

Original Array

[1,2,3]

↓

1 × 2 = 2

↓

2 × 2 = 4

↓

3 × 2 = 6

↓

New Array

[2,4,6]

---------------------------------------------------------

Properties

✔ Returns a new array

✔ Original array remains unchanged

✔ Executes callback for every element

✔ Length of new array is same as original

=========================================================
*/


// Original Array

const numbers = [1, 2, 3, 4, 5];


// Custom map() implementation

function customMap(array, callback) {

    const result = [];

    for (let i = 0; i < array.length; i++) {

        result.push(

            callback(array[i], i, array)

        );

    }

    return result;

}


// Example 1

const doubled = customMap(

    numbers,

    function(value) {

        return value * 2;

    }

);

console.log("Original Array:");
console.log(numbers);

console.log("\nDoubled Array:");
console.log(doubled);


// Example 2

const squares = customMap(

    numbers,

    function(value) {

        return value * value;

    }

);

console.log("\nSquared Array:");
console.log(squares);


// Example 3

const students = [

    {

        name: "Ali",

        marks: 80

    },

    {

        name: "Sara",

        marks: 90

    },

    {

        name: "John",

        marks: 75

    }

];


const names = customMap(

    students,

    function(student) {

        return student.name;

    }

);

console.log("\nStudent Names:");
console.log(names);


// Example 4

const greetings = customMap(

    students,

    function(student) {

        return "Hello " + student.name;

    }

);

console.log("\nGreetings:");
console.log(greetings);


/*

==================================================

Expected Output

==================================================

Original Array

[1,2,3,4,5]

Doubled Array

[2,4,6,8,10]

Squared Array

[1,4,9,16,25]

Student Names

["Ali","Sara","John"]

Greetings

[
"Hello Ali",
"Hello Sara",
"Hello John"
]

==================================================

Interview Notes

✔ map() returns a NEW array.

✔ Original array is not modified.

✔ map() executes callback for every element.

✔ The returned array has the same length.

✔ Used for transforming data.

==================================================

Difference

map()

Input

[1,2,3]

↓

Transformation

↓

Output

[2,4,6]

==================================================

Interview Question

Q. Why do we use map()?

Answer:

map() is used when we want to transform every element
of an array and create a new array without changing
the original array.

Example:

[1,2,3]

↓

multiply by 2

↓

[2,4,6]

==================================================

*/