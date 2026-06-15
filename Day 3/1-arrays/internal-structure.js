/*
======================================================
Topic : Arrays - Internal Structure
======================================================

Theory

An Array is an ordered collection of elements.

In JavaScript, an array is actually a special type of
object whose keys are numeric indexes.

Example:

const arr = ["Apple","Mango","Banana"]

Internally JavaScript treats it similar to

{
    0:"Apple",
    1:"Mango",
    2:"Banana",
    length:3
}

Arrays are dynamic, meaning their size can grow or
shrink automatically.

Time Complexity

Access by index -> O(1)

Example:

arr[0]

returns the first element directly.

======================================================
*/


// Creating an array

const fruits = ["Apple", "Mango", "Banana", "Orange"];


// Printing entire array

console.log("Original Array:");
console.log(fruits);


// Accessing elements

console.log("\nFirst Element:");
console.log(fruits[0]);

console.log("\nSecond Element:");
console.log(fruits[1]);

console.log("\nThird Element:");
console.log(fruits[2]);

console.log("\nFourth Element:");
console.log(fruits[3]);


// Length of array

console.log("\nLength of Array:");
console.log(fruits.length);


// Arrays are dynamic

fruits.push("Grapes");

console.log("\nAfter push():");
console.log(fruits);


// Remove last element

fruits.pop();

console.log("\nAfter pop():");
console.log(fruits);


// Updating element

fruits[1] = "Pineapple";

console.log("\nAfter Updating:");
console.log(fruits);


// Loop through array

console.log("\nTraversing Array:");

for(let i=0;i<fruits.length;i++){

    console.log(
        "Index:",
        i,
        "Value:",
        fruits[i]
    );

}


/*

========================

Expected Output

========================

Original Array

["Apple","Mango","Banana","Orange"]

First Element

Apple

Second Element

Mango

Third Element

Banana

Fourth Element

Orange

Length

4

After push()

["Apple","Mango","Banana","Orange","Grapes"]

After pop()

["Apple","Mango","Banana","Orange"]

After Updating()

["Apple","Pineapple","Banana","Orange"]

Traversing Array

Index:0 Value:Apple

Index:1 Value:Pineapple

Index:2 Value:Banana

Index:3 Value:Orange

========================

Interview Notes

✔ Arrays are ordered collections.

✔ Arrays are dynamic.

✔ Arrays use zero-based indexing.

✔ Arrays internally behave like objects with
numeric keys.

✔ Access by index is O(1).

========================

*/