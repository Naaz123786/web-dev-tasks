/*
=========================================================
Topic : Custom Implementation of reduce()
=========================================================

THEORY

The reduce() method is used to reduce an array
into a single value.

That value can be:

✔ Sum
✔ Product
✔ Maximum
✔ Minimum
✔ Object
✔ Array
✔ String

---------------------------------------------------------

Syntax

array.reduce(

(accumulator,currentValue,index,array)=>{

return updatedAccumulator;

},

initialValue

);

---------------------------------------------------------

What is Accumulator?

Accumulator stores the result of previous iterations.

Example

Array

[10,20,30,40]

Initial Value

0

Iteration 1

0 + 10 = 10

Iteration 2

10 + 20 = 30

Iteration 3

30 + 30 = 60

Iteration 4

60 + 40 = 100

Final Answer

100

---------------------------------------------------------

How reduce() Works

Array

[1,2,3,4]

↓

Accumulator = 0

↓

0+1=1

↓

1+2=3

↓

3+3=6

↓

6+4=10

↓

Return 10

---------------------------------------------------------

Properties

✔ Returns a single value

✔ Original array is unchanged

✔ Uses an accumulator

✔ Very useful for complex data processing

=========================================================
*/


// Original Array

const numbers = [10,20,30,40];


// Custom reduce()

function customReduce(array,callback,initialValue){

    let accumulator = initialValue;

    for(let i=0;i<array.length;i++){

        accumulator = callback(

            accumulator,

            array[i],

            i,

            array

        );

    }

    return accumulator;

}


// Example 1
// Sum

const sum = customReduce(

numbers,

function(acc,current){

return acc + current;

},

0

);

console.log("Sum:");
console.log(sum);



// Example 2
// Product

const product = customReduce(

numbers,

function(acc,current){

return acc * current;

},

1

);

console.log("\nProduct:");
console.log(product);



// Example 3
// Maximum

const max = customReduce(

numbers,

function(acc,current){

return current > acc ? current : acc;

},

numbers[0]

);

console.log("\nMaximum:");
console.log(max);



// Example 4
// Minimum

const min = customReduce(

numbers,

function(acc,current){

return current < acc ? current : acc;

},

numbers[0]

);

console.log("\nMinimum:");
console.log(min);



// Example 5
// Concatenate Strings

const words = [

"JavaScript",

"is",

"awesome"

];

const sentence = customReduce(

words,

function(acc,current){

return acc + " " + current;

},

""

);

console.log("\nSentence:");
console.log(sentence.trim());



/*

==================================================

Expected Output

==================================================

Sum

100

Product

240000

Maximum

40

Minimum

10

Sentence

JavaScript is awesome

==================================================

Interview Notes

✔ reduce() returns ONE value.

✔ It uses an accumulator.

✔ It can create:

- Sum
- Product
- Maximum
- Minimum
- Objects
- Arrays
- Strings

✔ Original array is not modified.

==================================================

Difference

map()

Many values

↓

Many values

------------------------

filter()

Many values

↓

Selected values

------------------------

reduce()

Many values

↓

Single value

==================================================

Interview Question

Q. What is reduce() used for?

Answer:

reduce() is used to combine all elements
of an array into a single value using an
accumulator.

Examples:

✔ Sum

[10,20,30]

↓

60

----------------

✔ Product

[2,3,4]

↓

24

----------------

✔ Maximum

[10,50,30]

↓

50

----------------

✔ String

["I","Love","JS"]

↓

"I Love JS"

==================================================

*/