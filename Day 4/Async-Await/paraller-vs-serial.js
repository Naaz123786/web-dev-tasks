/*
=========================================================
Topic : Parallel vs Serial Execution using async/await
=========================================================

THEORY

When working with asynchronous operations, tasks
can be executed in two ways:

1. Serial Execution

2. Parallel Execution

---------------------------------------------------------

Serial Execution

Tasks execute one after another.

Task 1

↓

Task 2

↓

Task 3

Total Time

=

Task1 + Task2 + Task3

---------------------------------------------------------

Parallel Execution

Tasks execute simultaneously.

Task1

↓

Task2

↓

Task3

↓

All run together

Total Time

=

Maximum(Task1, Task2, Task3)

---------------------------------------------------------

Which is Faster?

Serial

3s + 2s + 1s = 6s

Parallel

max(3s,2s,1s)=3s

Therefore,

Parallel execution is generally faster when
tasks are independent.

=========================================================
*/


// ======================================
// Helper Function
// ======================================

function delay(name,time){

    return new Promise((resolve)=>{

        setTimeout(()=>{

            console.log(name,"Completed");

            resolve(name);

        },time);

    });

}



// ======================================
// Example 1
// Serial Execution
// ======================================

async function serialExecution(){

    console.log("\nExample 1");

    console.log("Serial Execution Started");

    await delay("Task A",1000);

    await delay("Task B",1000);

    await delay("Task C",1000);

    console.log("Serial Execution Finished");

}

serialExecution();




// ======================================
// Example 2
// Parallel Execution
// ======================================

async function parallelExecution(){

    console.log("\nExample 2");

    console.log("Parallel Execution Started");

    await Promise.all([

        delay("Task X",1000),

        delay("Task Y",1000),

        delay("Task Z",1000)

    ]);

    console.log("Parallel Execution Finished");

}

parallelExecution();




// ======================================
// Example 3
// Promise.all()
// ======================================

async function fetchData(){

    const result = await Promise.all([

        Promise.resolve("User Data"),

        Promise.resolve("Product Data"),

        Promise.resolve("Order Data")

    ]);

    console.log("\nExample 3");

    console.log(result);

}

fetchData();




// ======================================
// Example 4
// Promise.allSettled()
// ======================================

async function allSettledExample(){

    const result = await Promise.allSettled([

        Promise.resolve("Success"),

        Promise.reject("Failed"),

        Promise.resolve("Completed")

    ]);

    console.log("\nExample 4");

    console.log(result);

}

allSettledExample();




// ======================================
// Example 5
// Promise.race()
// ======================================

async function raceExample(){

    const winner = await Promise.race([

        delay("Fast Task",500),

        delay("Slow Task",2000)

    ]);

    console.log("\nExample 5");

    console.log("Winner:",winner);

}

raceExample();




// ======================================
// Example 6
// Parallel API Simulation
// ======================================

async function loadDashboard(){

    console.log("\nExample 6");

    const [

        users,

        products,

        orders

    ] = await Promise.all([

        Promise.resolve("Users Loaded"),

        Promise.resolve("Products Loaded"),

        Promise.resolve("Orders Loaded")

    ]);

    console.log(users);

    console.log(products);

    console.log(orders);

}

loadDashboard();




/*

==================================================

Expected Output

==================================================

Example 1

Serial Execution Started

Task A Completed

Task B Completed

Task C Completed

Serial Execution Finished

--------------------------------

Example 2

Parallel Execution Started

Task X Completed

Task Y Completed

Task Z Completed

Parallel Execution Finished

(All tasks run simultaneously)

--------------------------------

Example 3

[
"User Data",
"Product Data",
"Order Data"
]

--------------------------------

Example 4

[
{status:"fulfilled",value:"Success"},
{status:"rejected",reason:"Failed"},
{status:"fulfilled",value:"Completed"}
]

--------------------------------

Example 5

Fast Task Completed

Winner:

Fast Task

--------------------------------

Example 6

Users Loaded

Products Loaded

Orders Loaded

==================================================

Interview Notes

✔ await executes tasks sequentially when used
one after another.

✔ Promise.all() executes independent tasks
in parallel.

✔ Promise.all() fails immediately if any
Promise rejects.

✔ Promise.allSettled() waits for every Promise
to finish regardless of success or failure.

✔ Promise.race() returns the first settled
Promise.

==================================================

Interview Questions

Q1. What is Serial Execution?

Answer:

Serial execution runs asynchronous tasks
one after another. The next task starts only
after the previous task completes.

------------------------------------------------

Q2. What is Parallel Execution?

Answer:

Parallel execution starts multiple asynchronous
tasks at the same time and waits for all of them
to complete.

------------------------------------------------

Q3. When should Promise.all() be used?

Answer:

When multiple independent asynchronous tasks
can run simultaneously for better performance.

------------------------------------------------

Q4. Difference between Promise.all()
and Promise.allSettled()?

Answer:

Promise.all()

✔ Returns when all succeed

✘ Rejects immediately if one fails

----------------------------

Promise.allSettled()

✔ Waits for every Promise

✔ Returns both fulfilled and rejected results

------------------------------------------------

Q5. Which is faster?

Answer:

For independent tasks,

Promise.all() (parallel execution)

is generally faster than awaiting each task
one by one (serial execution).

==================================================

*/