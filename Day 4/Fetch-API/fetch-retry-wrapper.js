/*
=========================================================
Topic : Fetch Wrapper with Retry Logic
=========================================================

THEORY

In real-world applications, network requests may fail
because of:

✔ Slow Internet
✔ Temporary Server Failure
✔ Network Timeout
✔ DNS Issues

Instead of failing immediately, applications often
retry the request automatically.

This technique is called Retry Logic.

---------------------------------------------------------

Execution Flow

fetch()

↓

Success ?

↓

Yes

↓

Return Data

------------------------

No

↓

Retry

↓

Success ?

↓

Yes

↓

Return Data

------------------------

No

↓

Retry Again

↓

Maximum Retry Reached

↓

Throw Error

---------------------------------------------------------

Advantages

✔ Better User Experience

✔ Handles Temporary Failures

✔ Reduces Manual Refresh

✔ Commonly used in Production Systems

=========================================================
*/


// ======================================
// Helper Function
// Delay
// ======================================

function delay(ms){

    return new Promise((resolve)=>{

        setTimeout(resolve,ms);

    });

}



// ======================================
// Fetch Wrapper with Retry Logic
// ======================================

async function fetchWithRetry(

    url,

    options = {},

    retries = 3,

    retryDelay = 1000

){

    for(

        let attempt = 1;

        attempt <= retries;

        attempt++

    ){

        try{

            console.log(

                `Attempt ${attempt}`

            );

            const response = await fetch(

                url,

                options

            );

            if(!response.ok){

                throw new Error(

                    `HTTP Error: ${response.status}`

                );

            }

            return await response.json();

        }

        catch(error){

            console.log(

                `Attempt ${attempt} Failed`

            );

            console.log(error.message);

            if(attempt === retries){

                throw new Error(

                    "Maximum Retry Limit Reached"

                );

            }

            console.log(

                `Retrying in ${retryDelay} ms...`

            );

            await delay(retryDelay);

        }

    }

}



// ======================================
// Example 1
// Successful Request
// ======================================

async function example1(){

    try{

        const data = await fetchWithRetry(

            "https://jsonplaceholder.typicode.com/posts/1"

        );

        console.log("\nExample 1");

        console.log(data);

    }

    catch(error){

        console.log(error.message);

    }

}

// example1();




// ======================================
// Example 2
// Failed Request
// ======================================

async function example2(){

    try{

        const data = await fetchWithRetry(

            "https://jsonplaceholder.typicode.com/invalid",

            {},

            3,

            2000

        );

        console.log(data);

    }

    catch(error){

        console.log("\nExample 2");

        console.log(error.message);

    }

}

// example2();




// ======================================
// Example 3
// Custom Retry Count
// ======================================

async function example3(){

    try{

        const data = await fetchWithRetry(

            "https://jsonplaceholder.typicode.com/posts/2",

            {},

            5,

            500

        );

        console.log("\nExample 3");

        console.log(data);

    }

    catch(error){

        console.log(error.message);

    }

}

// example3();




/*

==================================================

Expected Output

==================================================

Example 1

Attempt 1

Success

{

id:1,

title:"...",

body:"..."

}

--------------------------------

Example 2

Attempt 1

Failed

Retrying...

Attempt 2

Failed

Retrying...

Attempt 3

Failed

Maximum Retry Limit Reached

--------------------------------

Example 3

Attempt 1

Success

{

id:2,

title:"...",

body:"..."

}

==================================================

Execution Flow

fetch()

↓

Success ?

↓

Yes

↓

Return Data

-----------------------

No

↓

Retry

↓

Success ?

↓

Yes

↓

Return Data

-----------------------

No

↓

Retry Again

↓

Retry Limit Exceeded

↓

Throw Error

==================================================

Interview Notes

✔ Retry Logic automatically retries failed requests.

✔ fetch() returns a Promise.

✔ response.ok should always be checked.

✔ delay() is used to pause before retrying.

✔ Retry count and delay should be configurable.

✔ Widely used in production APIs and microservices.

==================================================

Interview Questions

Q1. What is Retry Logic?

Answer:

Retry Logic is a technique where a failed request
is automatically attempted again before reporting
an error to the user.

------------------------------------------------

Q2. Why do we use Retry Logic?

Answer:

Because many failures are temporary, such as:

✔ Network issues

✔ Temporary server overload

✔ Timeout errors

Retrying improves reliability and user experience.

------------------------------------------------

Q3. Why should we check response.ok?

Answer:

Because fetch() resolves even for HTTP errors
like 404 and 500.

Checking response.ok ensures that unsuccessful
HTTP responses are handled properly.

------------------------------------------------

Q4. What happens when the maximum retry limit
is reached?

Answer:

The wrapper throws an error, allowing the calling
code to handle the failure appropriately using
try...catch.

==================================================

*/