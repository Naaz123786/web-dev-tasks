/*
=========================================================
Topic : Using reduce() to Compute Nested Structures
=========================================================

THEORY

The reduce() method is not only used for calculating
sum or product. It is also used to transform complex
nested data structures into a single object or value.

This is one of the most common interview questions.

---------------------------------------------------------

Problem Statement

We have an array of users.

Each user has multiple skills.

Example

Users

[
    {
        name:"Ali",
        skills:["JavaScript","React"]
    },

    {
        name:"Sara",
        skills:["JavaScript","Node"]
    }
]

We want to count how many times each skill appears.

Expected Result

{

JavaScript:2,

React:1,

Node:1

}

---------------------------------------------------------

How reduce() Works

Start with

{}

↓

User 1

Skills

JavaScript

React

↓

{

JavaScript:1,

React:1

}

↓

User 2

Skills

JavaScript

Node

↓

{

JavaScript:2,

React:1,

Node:1

}

=========================================================
*/


// Original Data

const users = [

    {
        name:"Ali",
        skills:["JavaScript","React"]
    },
    
    {
        name:"Sara",
        skills:["JavaScript","Node"]
    },
    
    {
        name:"John",
        skills:["React","Node"]
    },
    
    {
        name:"David",
        skills:["JavaScript","React","Node"]
    }
    
    ];
    
    
    
    // Counting Skills
    
    const skillCount = users.reduce(
    
    (accumulator,user)=>{
    
        user.skills.forEach(skill=>{
    
            accumulator[skill] =
            (accumulator[skill] || 0) + 1;
    
        });
    
        return accumulator;
    
    },
    
    {}
    
    );
    
    console.log("Skill Count");
    
    console.log(skillCount);
    
    
    
    /*
    ---------------------------------------------------------
    Example 2
    
    Count Student Grades
    ---------------------------------------------------------
    */
    
    const students=[
    
    {
    name:"Ali",
    grade:"A"
    },
    
    {
    name:"Sara",
    grade:"B"
    },
    
    {
    name:"John",
    grade:"A"
    },
    
    {
    name:"David",
    grade:"C"
    },
    
    {
    name:"Alex",
    grade:"B"
    }
    
    ];
    
    
    const gradeCount=students.reduce(
    
    (acc,student)=>{
    
    acc[student.grade]=(acc[student.grade]||0)+1;
    
    return acc;
    
    },
    
    {}
    
    );
    
    console.log("\nGrade Count");
    
    console.log(gradeCount);
    
    
    
    /*
    ---------------------------------------------------------
    Example 3
    
    Count Product Categories
    ---------------------------------------------------------
    */
    
    const products=[
    
    {
    name:"Laptop",
    category:"Electronics"
    },
    
    {
    name:"Phone",
    category:"Electronics"
    },
    
    {
    name:"Apple",
    category:"Food"
    },
    
    {
    name:"Milk",
    category:"Food"
    },
    
    {
    name:"Shirt",
    category:"Clothing"
    }
    
    ];
    
    
    const categoryCount=products.reduce(
    
    (acc,product)=>{
    
    acc[product.category]=
    (acc[product.category]||0)+1;
    
    return acc;
    
    },
    
    {}
    
    );
    
    console.log("\nCategory Count");
    
    console.log(categoryCount);
    
    
    
    /*
    
    ==================================================
    
    Expected Output
    
    ==================================================
    
    Skill Count
    
    {
    
    JavaScript:3,
    
    React:3,
    
    Node:3
    
    }
    
    ----------------------------
    
    Grade Count
    
    {
    
    A:2,
    
    B:2,
    
    C:1
    
    }
    
    ----------------------------
    
    Category Count
    
    {
    
    Electronics:2,
    
    Food:2,
    
    Clothing:1
    
    }
    
    ==================================================
    
    Interview Notes
    
    ✔ reduce() can convert an array into an object.
    
    ✔ reduce() is useful for:
    
    - Frequency Counter
    
    - Grouping Data
    
    - Summation
    
    - Object Creation
    
    - Data Transformation
    
    ✔ It processes every element and updates
    the accumulator.
    
    ==================================================
    
    Interview Question
    
    Q. Why is reduce() powerful?
    
    Answer:
    
    Because it can transform an entire array into
    a single value such as:
    
    ✔ Number
    
    ✔ Object
    
    ✔ Array
    
    ✔ String
    
    ✔ Frequency Counter
    
    ✔ Grouped Data
    
    Example
    
    Input
    
    [
    
    "JS",
    
    "React",
    
    "JS"
    
    ]
    
    ↓
    
    Output
    
    {
    
    JS:2,
    
    React:1
    
    }
    
    ==================================================
    
    */