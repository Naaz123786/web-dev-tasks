/*
=========================================================
Topic : Custom Implementation of filter()
=========================================================

THEORY

The filter() method is used to select elements
from an array based on a condition.

It returns a NEW array containing only those
elements for which the callback function returns
true.

The original array is NOT modified.

---------------------------------------------------------

Syntax

array.filter(function(currentValue,index,array){

});

---------------------------------------------------------

Example

const numbers=[1,2,3,4,5,6];

const even=numbers.filter(num=>num%2===0);

Output

[2,4,6]

---------------------------------------------------------

How filter() Works

Original Array

[1,2,3,4,5,6]

↓

1 → false ❌

2 → true ✅

3 → false ❌

4 → true ✅

5 → false ❌

6 → true ✅

↓

New Array

[2,4,6]

---------------------------------------------------------

Properties

✔ Returns a NEW array

✔ Original array remains unchanged

✔ Callback must return true or false

✔ Result length may be smaller than original

=========================================================
*/


// Original Array

const numbers = [1,2,3,4,5,6,7,8,9,10];


// Custom filter() implementation

function customFilter(array, callback){

    const result=[];

    for(let i=0;i<array.length;i++){

        if(callback(array[i],i,array)){

            result.push(array[i]);

        }

    }

    return result;

}


// Example 1

const evenNumbers = customFilter(

    numbers,

    function(value){

        return value % 2 === 0;

    }

);

console.log("Original Array:");
console.log(numbers);

console.log("\nEven Numbers:");
console.log(evenNumbers);


// Example 2

const oddNumbers = customFilter(

    numbers,

    function(value){

        return value % 2 !== 0;

    }

);

console.log("\nOdd Numbers:");
console.log(oddNumbers);


// Example 3

const students=[

{

name:"Ali",

marks:80

},

{

name:"Sara",

marks:45

},

{

name:"John",

marks:90

},

{

name:"David",

marks:35

}

];


const passedStudents = customFilter(

    students,

    function(student){

        return student.marks>=50;

    }

);

console.log("\nPassed Students:");
console.log(passedStudents);


// Example 4

const adults = customFilter(

[

{name:"A",age:15},

{name:"B",age:21},

{name:"C",age:30},

{name:"D",age:17}

],

function(person){

return person.age>=18;

}

);

console.log("\nAdults:");
console.log(adults);


/*

==================================================

Expected Output

==================================================

Original Array

[1,2,3,4,5,6,7,8,9,10]

Even Numbers

[2,4,6,8,10]

Odd Numbers

[1,3,5,7,9]

Passed Students

[
{name:"Ali",marks:80},
{name:"John",marks:90}
]

Adults

[
{name:"B",age:21},
{name:"C",age:30}
]

==================================================

Interview Notes

✔ filter() returns a NEW array.

✔ Original array is not modified.

✔ It selects elements based on a condition.

✔ Callback should return true or false.

✔ Result length can be smaller than the original.

==================================================

Difference Between map() and filter()

map()

Input

[1,2,3]

↓

Transform

↓

[2,4,6]

Length remains same.

----------------------------------------

filter()

Input

[1,2,3,4,5,6]

↓

Condition

↓

Even Numbers

↓

[2,4,6]

Length may decrease.

==================================================

Interview Question

Q. What is the difference between map() and filter()?

Answer:

map() transforms every element and returns
a new array of the same length.

filter() selects only those elements that satisfy
a condition and returns a new array whose length
may be smaller than the original array.

Example

map()

[1,2,3]

↓

×2

↓

[2,4,6]

-------------------------

filter()

[1,2,3,4]

↓

even

↓

[2,4]

==================================================

*/