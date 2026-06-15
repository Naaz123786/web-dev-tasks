# Fetch API in JavaScript

## Overview

The **Fetch API** is a modern JavaScript interface used to make HTTP requests and communicate with servers asynchronously. It is Promise-based and provides a clean, flexible, and powerful way to perform network operations such as retrieving, creating, updating, and deleting data.

This module covers the complete Fetch API workflow, including request creation, response handling, error propagation, and implementing a reusable fetch wrapper with retry logic.

---

# Topics Covered

- Introduction to Fetch API
- Fetch Request Lifecycle
- HTTP Methods (GET, POST)
- Response Object
- Parsing JSON Data
- Async/Await with Fetch
- Error Handling
- Error Propagation
- Response Status Validation
- Retry Logic
- Fetch Wrapper Utility

---

# Files Included

| File Name | Description |
|-----------|-------------|
| `fetch-pipeline.js` | Demonstrates the Fetch API lifecycle, GET and POST requests, response parsing, and error handling. |
| `fetch-retry-wrapper.js` | Implements a reusable Fetch wrapper with automatic retry logic and configurable retry attempts. |

---

# Learning Objectives

After completing this module, you will be able to:

- Understand how the Fetch API works.
- Perform GET and POST requests.
- Work with the Response object.
- Convert JSON responses into JavaScript objects.
- Handle network and HTTP errors correctly.
- Implement retry logic for failed requests.
- Build reusable API utility functions.
- Write production-ready asynchronous code.

---

# What is Fetch API?

The Fetch API is a built-in browser API used to send HTTP requests to a server.

Unlike older approaches such as `XMLHttpRequest`, Fetch is Promise-based and works seamlessly with `async/await`.

Example:

```javascript
fetch("https://jsonplaceholder.typicode.com/posts");
```

---

# Fetch API Request Flow

```text
Application

↓

fetch(url)

↓

Browser

↓

HTTP Request

↓

Server

↓

HTTP Response

↓

Response Object

↓

response.json()

↓

JavaScript Object

↓

Application
```

---

# Basic GET Request

```javascript
async function getPosts() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
    );

    const data = await response.json();

    console.log(data);

}
```

---

# Basic POST Request

```javascript
async function createPost() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: "JavaScript",
                body: "Fetch API",
                userId: 1
            })
        }
    );

    const data = await response.json();

    console.log(data);

}
```

---

# Response Object

The `fetch()` function returns a Promise that resolves to a **Response** object.

Useful properties include:

- `response.ok`
- `response.status`
- `response.headers`
- `response.url`

Example:

```javascript
if (!response.ok) {

    throw new Error("HTTP Request Failed");

}
```

---

# response.json()

The server response is not automatically converted into a JavaScript object.

`response.json()` reads the response body and converts it into JSON.

Example:

```javascript
const data = await response.json();
```

Since it returns a Promise, it should be awaited.

---

# Error Handling

Errors should be handled using `try...catch`.

```javascript
try {

    const response = await fetch(url);

    if (!response.ok) {

        throw new Error("Request Failed");

    }

    const data = await response.json();

    console.log(data);

}

catch(error){

    console.log(error.message);

}
```

---

# Error Propagation

One important concept is that **Fetch does not automatically reject for HTTP status codes like 404 or 500**.

It only rejects for network failures.

Therefore:

```javascript
if (!response.ok) {

    throw new Error("HTTP Error");

}
```

should always be used when validating responses.

---

# Retry Logic

Retry Logic automatically retries failed requests before throwing an error.

Execution Flow:

```text
Request

↓

Success?

↓

Yes

↓

Return Data

----------------------

No

↓

Retry

↓

Success?

↓

Yes

↓

Return Data

----------------------

No

↓

Retry Again

↓

Maximum Retry Limit

↓

Throw Error
```

---

# Advantages of Retry Logic

- Improves reliability
- Handles temporary network failures
- Reduces manual retries
- Improves user experience
- Commonly used in production applications

---

# Async/Await with Fetch

Example:

```javascript
async function loadUser() {

    try {

        const response = await fetch(url);

        if (!response.ok) {

            throw new Error("Request Failed");

        }

        const user = await response.json();

        console.log(user);

    }

    catch(error){

        console.log(error);

    }

}
```

---

# Real-World Applications

The Fetch API is commonly used in:

- REST APIs
- React Applications
- Next.js Applications
- Node.js Backends
- Authentication Systems
- Dashboard Applications
- E-commerce Websites
- File Upload Services
- Admin Panels

---

# Interview Questions Covered

- What is the Fetch API?
- What does `fetch()` return?
- What is a Response object?
- Why do we use `response.json()`?
- Does `fetch()` reject on a 404 response?
- What is `response.ok`?
- What is error propagation?
- What is retry logic?
- Why is retry logic important?
- How is Fetch API used with `async/await`?

---

# Key Takeaways

- Fetch API is Promise-based.
- `fetch()` returns a Response object.
- `response.json()` also returns a Promise.
- Fetch rejects only for network failures.
- HTTP errors should be checked using `response.ok`.
- Retry logic improves reliability.
- Async/Await makes asynchronous code cleaner and easier to maintain.

---

# Conclusion

The Fetch API is the standard way to perform HTTP requests in modern JavaScript. Understanding request lifecycles, response handling, error propagation, and retry mechanisms enables developers to build scalable, reliable, and production-ready applications. Mastering these concepts is essential for technical interviews and real-world software development.