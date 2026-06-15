/*
=========================================================
Topic : Reusable Destructuring Utility
=========================================================

THEORY

In real-world applications, objects often contain
many properties, but we may need only a few of them.

Instead of manually creating a new object every time,

Example

const user={

name:"Ali",

age:20,

city:"Delhi",

country:"India"

};

const result={

name:user.name,

city:user.city

};

We can create reusable utility functions.

---------------------------------------------------------

Utility Functions

✔ pick()

Returns only selected properties.

✔ omit()

Returns an object after removing selected properties.

---------------------------------------------------------

Advantages

✔ Reusable

✔ Cleaner code

✔ Less repetition

✔ Commonly used in APIs and React projects

=========================================================
*/


// =====================================
// Utility 1
// pick()
// =====================================

function pick(object, keys){

    const result={};

    keys.forEach(function(key){

        if(key in object){

            result[key]=object[key];

        }

    });

    return result;

}



// Example

const user={

    name:"Naznin",

    age:22,

    city:"Kolkata",

    country:"India",

    profession:"Developer"

};

const selected=pick(

    user,

    [

        "name",

        "city"

    ]

);

console.log("pick() Result");

console.log(selected);



// =====================================
// Utility 2
// omit()
// =====================================

function omit(object, keys){

    const result={};

    for(const key in object){

        if(!keys.includes(key)){

            result[key]=object[key];

        }

    }

    return result;

}



// Example

const removed=omit(

    user,

    [

        "age",

        "country"

    ]

);

console.log("\nomit() Result");

console.log(removed);



// =====================================
// Example 3
// Destructuring with Rest Operator
// =====================================

const employee={

id:101,

name:"Sara",

department:"IT",

salary:50000

};

const{

name,

...remainingData

}=employee;

console.log("\nName");

console.log(name);

console.log("\nRemaining Data");

console.log(remainingData);



// =====================================
// Example 4
// Nested Destructuring Utility
// =====================================

const student={

name:"John",

address:{

city:"Delhi",

state:"Delhi"

},

course:"BCA"

};

const{

address:{

city

}

}=student;

console.log("\nNested Value");

console.log(city);



// =====================================
// Example 5
// Function Parameter Destructuring
// =====================================

function display({

name,

course

}){

console.log("\nStudent Details");

console.log(name);

console.log(course);

}

display({

name:"Alex",

course:"MCA"

});




/*

==================================================

Expected Output

==================================================

pick() Result

{

name:"Naznin",

city:"Kolkata"

}

--------------------------------

omit() Result

{

name:"Naznin",

city:"Kolkata",

profession:"Developer"

}

--------------------------------

Name

Sara

--------------------------------

Remaining Data

{

id:101,

department:"IT",

salary:50000

}

--------------------------------

Nested Value

Delhi

--------------------------------

Student Details

Alex

MCA

==================================================

Interview Notes

✔ pick() selects only required properties.

✔ omit() removes specified properties.

✔ Rest Operator collects remaining properties.

✔ Destructuring makes code clean and readable.

✔ Utility functions improve code reusability.

==================================================

Interview Questions

Q1. Why do we create destructuring utilities?

Answer:

To avoid repetitive code and make object
manipulation reusable and maintainable.

------------------------------------------------

Q2. What does pick() do?

Answer:

pick() returns a new object containing only
the specified properties.

Example

Input

{

name:"Ali",

age:20,

city:"Delhi"

}

pick(["name","city"])

↓

Output

{

name:"Ali",

city:"Delhi"

}

------------------------------------------------

Q3. What does omit() do?

Answer:

omit() returns a new object after removing
the specified properties.

Example

Input

{

name:"Ali",

age:20,

city:"Delhi"

}

omit(["age"])

↓

Output

{

name:"Ali",

city:"Delhi"

}

------------------------------------------------

Q4. Where are these utilities used?

Answer:

✔ React Applications

✔ Node.js APIs

✔ Data Transformation

✔ Object Manipulation

✔ Clean and Reusable Code

==================================================

*/