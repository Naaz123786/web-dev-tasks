/*
=========================================================
Topic : Arrays - Amortized Time Complexity
=========================================================

THEORY

Time Complexity tells us how much time an operation
takes as the input size increases.

For Arrays:

Access by index      -> O(1)
push()               -> Amortized O(1)
pop()                -> O(1)
shift()              -> O(n)
unshift()            -> O(n)

---------------------------------------------------------

What is Amortized Time?

Normally push() inserts an element at the end of
the array in constant time O(1).

Example

[10,20,30]

↓

push(40)

↓

[10,20,30,40]

Very fast.

---------------------------------------------------------

But sometimes the internal storage becomes full.

Suppose memory can store only:

[10][20][30][40]

Now we do

push(50)

JavaScript Engine will:

Step 1:
Create a larger memory block.

↓

Step 2:
Copy old elements.

↓

Step 3:
Insert new element.

↓

New Array

[10][20][30][40][50]

This copying takes O(n).

---------------------------------------------------------

So why do we still say push() is O(1)?

Because resizing does NOT happen every time.

Example:

push()
push()
push()
push()
push()
push()
push()

Most operations are O(1).

Only a few operations become O(n).

Therefore,

Average Cost

=

Amortized O(1)

=========================================================
*/


// Creating an empty array

const numbers = [];


// Inserting elements using push()

numbers.push(10);
console.log("After push(10):", numbers);

numbers.push(20);
console.log("After push(20):", numbers);

numbers.push(30);
console.log("After push(30):", numbers);

numbers.push(40);
console.log("After push(40):", numbers);

numbers.push(50);
console.log("After push(50):", numbers);

numbers.push(60);
console.log("After push(60):", numbers);


// Current Length

console.log("\nLength of Array:");
console.log(numbers.length);


// Removing last element

numbers.pop();

console.log("\nAfter pop():");
console.log(numbers);


// Demonstrating shift()

numbers.shift();

console.log("\nAfter shift():");
console.log(numbers);


// Demonstrating unshift()

numbers.unshift(100);

console.log("\nAfter unshift(100):");
console.log(numbers);


/*

==================================================

Expected Output

==================================================

After push(10)

[10]

After push(20)

[10,20]

After push(30)

[10,20,30]

After push(40)

[10,20,30,40]

After push(50)

[10,20,30,40,50]

After push(60)

[10,20,30,40,50,60]

Length

6

After pop()

[10,20,30,40,50]

After shift()

[20,30,40,50]

After unshift(100)

[100,20,30,40,50]

==================================================

Interview Notes

✔ push()

Average Complexity

Amortized O(1)

✔ pop()

O(1)

✔ shift()

O(n)

Because all elements shift left.

✔ unshift()

O(n)

Because all elements shift right.

✔ Access using index

O(1)

==================================================

Interview Question

Q. Why is push() called Amortized O(1) instead of O(1)?

Answer:

Most push() operations simply add an element to the
end of the array in constant time.

Occasionally, JavaScript needs to allocate a larger
memory block and copy existing elements before adding
the new element, which takes O(n).

Since this resizing happens infrequently, the average
cost over many operations is called Amortized O(1).

==================================================

*/