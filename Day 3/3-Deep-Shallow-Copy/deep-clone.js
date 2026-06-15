/*
=========================================================
Topic : Deep Copy (Deep Clone) in JavaScript
=========================================================

THEORY

A Deep Copy creates a completely independent copy
of an object.

Unlike a Shallow Copy, every nested object and array
is also copied into new memory.

Therefore, modifying the copied object does NOT
affect the original object.

---------------------------------------------------------

Original Object

{

name:"Ali",

address:{

city:"Delhi"

}

}

↓

Deep Copy

{

name:"Ali",

address:{

city:"Delhi"

}

}

Both objects have different memory locations.

---------------------------------------------------------

Why not use

JSON.parse(JSON.stringify(object)) ?

Because it:

✘ Removes functions

✘ Removes undefined values

✘ Converts Date objects into strings

✘ Does not support Map and Set

✘ Fails with circular references

Therefore, a recursive deep clone function is a
better approach for learning.

=========================================================
*/


// ======================================
// Recursive Deep Clone Function
// ======================================

function deepClone(value){

    // Primitive values

    if(value === null || typeof value !== "object"){

        return value;

    }

    // Arrays

    if(Array.isArray(value)){

        return value.map(item => deepClone(item));

    }

    // Objects

    const clone = {};

    for(const key in value){

        if(Object.prototype.hasOwnProperty.call(value,key)){

            clone[key] = deepClone(value[key]);

        }

    }

    return clone;

}


// ======================================
// Example 1
// Nested Object
// ======================================

const original = {

    name:"Naznin",

    address:{

        city:"Kolkata",

        state:"West Bengal"

    }

};

const copied = deepClone(original);

copied.address.city = "Hyderabad";

console.log("Original Object:");

console.log(original);

console.log("\nCopied Object:");

console.log(copied);


// ======================================
// Example 2
// Array Inside Object
// ======================================

const student = {

    name:"Ali",

    skills:[

        "JavaScript",

        "React"

    ]

};

const studentCopy = deepClone(student);

studentCopy.skills.push("Node");

console.log("\nOriginal Student:");

console.log(student);

console.log("\nCopied Student:");

console.log(studentCopy);


// ======================================
// Example 3
// Nested Objects
// ======================================

const company={

    name:"ABC",

    employee:{

        id:101,

        details:{

            department:"IT",

            salary:50000

        }

    }

};

const companyCopy=deepClone(company);

companyCopy.employee.details.salary=90000;

console.log("\nOriginal Company:");

console.log(company);

console.log("\nCopied Company:");

console.log(companyCopy);


// ======================================
// Example 4
// Primitive Values
// ======================================

const user={

    name:"Sara",

    age:21

};

const userCopy=deepClone(user);

userCopy.age=30;

console.log("\nOriginal User:");

console.log(user);

console.log("\nCopied User:");

console.log(userCopy);


/*

==================================================

Expected Output

==================================================

Original Object

{

name:"Naznin",

address:{

city:"Kolkata",

state:"West Bengal"

}

}

Copied Object

{

name:"Naznin",

address:{

city:"Hyderabad",

state:"West Bengal"

}

}

(Original remains unchanged)

--------------------------------

Original Student

{

name:"Ali",

skills:[

"JavaScript",

"React"

]

}

Copied Student

{

name:"Ali",

skills:[

"JavaScript",

"React",

"Node"

]

}

--------------------------------

Original Company

salary:50000

Copied Company

salary:90000

--------------------------------

Original User

{

name:"Sara",

age:21

}

Copied User

{

name:"Sara",

age:30

}

==================================================

Interview Notes

✔ Deep Copy creates a completely independent object.

✔ Nested objects are copied recursively.

✔ Arrays are also cloned.

✔ Changes in the copied object do NOT affect
the original object.

✔ Recursive cloning is commonly asked in
JavaScript interviews.

==================================================

Difference

Shallow Copy

Original

↓

Nested Object

↑

Copy

(Both share same reference)

--------------------------------

Deep Copy

Original

↓

Nested Object

Copy

↓

New Nested Object

(Both are independent)

==================================================

Interview Question

Q. What is the difference between Shallow Copy
and Deep Copy?

Answer:

Shallow Copy copies only the first level of an
object. Nested objects and arrays are shared by
reference.

Deep Copy recursively copies every nested object
and array, creating completely independent data.

Example

const obj={

name:"Ali",

address:{

city:"Delhi"

}

};

Shallow Copy

copy.address.city="Mumbai";

Result

obj.address.city

↓

"Mumbai"

----------------------------

Deep Copy

copy.address.city="Mumbai";

Result

obj.address.city

↓

"Delhi"

because the original and copied objects do not
share the same nested reference.

==================================================

*/