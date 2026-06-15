/*
=========================================================
Topic : Sparse Arrays
=========================================================

THEORY

A Sparse Array is an array in which some indexes
do not contain values.

JavaScript allows us to assign values directly
to any index, even if previous indexes are empty.

Example:

const arr = [];

arr[5] = "JavaScript";

Internally it looks like

Index

0 → empty
1 → empty
2 → empty
3 → empty
4 → empty
5 → JavaScript

Although only one value exists,
the length becomes 6.

Reason:

Length = Highest Index + 1

---------------------------------------------------------

Normal Array

[10,20,30]

Indexes

0 → 10
1 → 20
2 → 30

Length = 3

---------------------------------------------------------

Sparse Array

const arr=[];

arr[5]="JS";

Indexes

0 → empty
1 → empty
2 → empty
3 → empty
4 → empty
5 → JS

Length = 6

---------------------------------------------------------

Important Points

✔ Sparse arrays contain empty slots.

✔ Empty slots are different from undefined values.

✔ Length depends on the highest index.

✔ Many array methods skip empty slots.

=========================================================
*/


// Creating an empty array

const arr = [];


// Assigning value at index 5

arr[5] = "JavaScript";


// Printing array

console.log("Array:");
console.log(arr);


// Printing length

console.log("\nLength:");
console.log(arr.length);


// Accessing elements

console.log("\nIndex 0:");
console.log(arr[0]);

console.log("\nIndex 5:");
console.log(arr[5]);


// Another example

const numbers = [];

numbers[2] = 100;

numbers[7] = 500;

console.log("\nSecond Sparse Array:");
console.log(numbers);

console.log("\nLength:");
console.log(numbers.length);


// Traversing using for loop

console.log("\nUsing for loop:");

for(let i=0;i<numbers.length;i++){

    console.log(i,numbers[i]);

}


// Traversing using forEach

console.log("\nUsing forEach:");

numbers.forEach((value,index)=>{

    console.log(index,value);

});


/*

==================================================

Expected Output

==================================================

Array

[ empty × 5, 'JavaScript' ]

Length

6

Index 0

undefined

Index 5

JavaScript

Second Sparse Array

[ empty × 2,100, empty × 4,500 ]

Length

8

Using for loop

0 undefined
1 undefined
2 100
3 undefined
4 undefined
5 undefined
6 undefined
7 500

Using forEach

2 100
7 500

==================================================

Interview Notes

✔ Sparse Array contains empty slots.

✔ Length = Highest Index + 1.

✔ Empty slots are not actual stored values.

✔ for loop visits every index.

✔ forEach() skips empty slots.

==================================================

Interview Question

Q. What is a Sparse Array?

Answer:

A Sparse Array is an array where some indexes
do not contain values. JavaScript still calculates
its length using the highest assigned index plus one,
creating empty slots (holes) for missing indexes.

==================================================

*/