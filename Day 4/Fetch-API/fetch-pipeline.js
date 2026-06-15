/*
=========================================================
Topic : Fetch API Pipeline & Error Propagation
=========================================================

THEORY

The Fetch API is a modern JavaScript API used to
make HTTP requests such as GET, POST, PUT and DELETE.

It returns a Promise.

---------------------------------------------------------

Basic Syntax

fetch(url)

↓

Returns Promise

↓

Response Object

↓

response.json()

↓

JavaScript Object

---------------------------------------------------------

Fetch Pipeline

Request

↓

Browser

↓

Server

↓

Response

↓

Promise Resolved

↓

response.json()

↓

JavaScript Object

---------------------------------------------------------

Important

fetch() only rejects when there is a

✔ Network Error

It does NOT reject for

404

500

401

etc.

Therefore we should manually check

response.ok

=========================================================
*/


// ======================================
// Example 1
// Basic GET Request
// ======================================

async function getUsers(){

    try{

        const response = await fetch(

            "https://jsonplaceholder.typicode.com/users"

        );

        const data = await response.json();

        console.log("Example 1");

        console.log(data);

    }

    catch(error){

        console.log(error);

    }

}

// getUsers();




// ======================================
// Example 2
// Checking response.ok
// ======================================

async function getPosts(){

    try{

        const response = await fetch(

            "https://jsonplaceholder.typicode.com/posts/1"

        );

        if(!response.ok){

            throw new Error(

                "HTTP Error : " + response.status

            );

        }

        const data = await response.json();

        console.log("\nExample 2");

        console.log(data);

    }

    catch(error){

        console.log(error.message);

    }

}

// getPosts();




// ======================================
// Example 3
// POST Request
// ======================================

async function createPost(){

    try{

        const response = await fetch(

            "https://jsonplaceholder.typicode.com/posts",

            {

                method:"POST",

                headers:{

                    "Content-Type":"application/json"

                },

                body:JSON.stringify({

                    title:"JavaScript",

                    body:"Learning Fetch API",

                    userId:1

                })

            }

        );

        const data = await response.json();

        console.log("\nExample 3");

        console.log(data);

    }

    catch(error){

        console.log(error);

    }

}

// createPost();




// ======================================
// Example 4
// Error Propagation
// ======================================

async function loadData(){

    try{

        const response = await fetch(

            "https://jsonplaceholder.typicode.com/invalid"

        );

        if(!response.ok){

            throw new Error(

                "Resource Not Found"

            );

        }

        const data = await response.json();

        console.log(data);

    }

    catch(error){

        console.log("\nExample 4");

        console.log(error.message);

    }

}

// loadData();




// ======================================
// Example 5
// finally()
// ======================================

async function fetchExample(){

    try{

        console.log("\nExample 5");

        console.log("Loading...");

        const response = await fetch(

            "https://jsonplaceholder.typicode.com/todos/1"

        );

        const data = await response.json();

        console.log(data);

    }

    catch(error){

        console.log(error);

    }

    finally{

        console.log("Request Finished");

    }

}

// fetchExample();




/*

==================================================

Expected Output

==================================================

Example 1

Array of Users

--------------------------------

Example 2

Post Object

--------------------------------

Example 3

Created Object

{

title:"JavaScript",

body:"Learning Fetch API",

userId:1,

id:101

}

--------------------------------

Example 4

Resource Not Found

--------------------------------

Example 5

Loading...

Todo Object

Request Finished

==================================================

Fetch Pipeline

Client

↓

fetch()

↓

Server

↓

Response

↓

response.ok ?

↓

Yes

↓

response.json()

↓

JavaScript Object

--------------------------

No

↓

throw Error

↓

catch()

==================================================

Interview Notes

✔ fetch() returns a Promise.

✔ response.json() also returns a Promise.

✔ fetch() does NOT reject on 404 or 500.

✔ Always check response.ok.

✔ Use try...catch for handling errors.

✔ finally() executes whether the request
succeeds or fails.

==================================================

Interview Questions

Q1. What does fetch() return?

Answer:

fetch() returns a Promise that resolves to a
Response object.

------------------------------------------------

Q2. Does fetch() reject on 404?

Answer:

No.

It rejects only for network failures.

404 and 500 still resolve successfully,
so response.ok should be checked.

------------------------------------------------

Q3. Why do we use response.json()?

Answer:

Because the server response is received as a
Response object. response.json() converts the
JSON body into a JavaScript object.

------------------------------------------------

Q4. What is Error Propagation?

Answer:

When an error is thrown inside an async function,
execution immediately moves to the nearest
catch block, allowing centralized error handling.

==================================================

*/