# HTTP Basics Notes

## 1. What is the HTTP Module?

The **HTTP module** is a built-in Node.js module that helps us create HTTP servers and handle HTTP requests and responses.

Since it is built into Node.js, we don't need to install it using npm.

```javascript
const http = require("http");
```

---

## 2. What is an HTTP Server?

An **HTTP server** is a program that listens for HTTP requests from clients (such as browsers or mobile apps), processes those requests, and sends back an HTTP response.

Example flow:

```text
Browser (Client)
       │
       │ HTTP Request
       ▼
HTTP Server
       │
       │ Process Request
       ▼
HTTP Response
       │
       ▼
Browser
```

---

## 3. What is a Request (`req`)?

A **request** is the message sent by the client to the server asking for something.

Examples:

* Open the home page.
* Get all tasks.
* Create a new task.
* Delete a task.

The request contains information such as:

* HTTP method (GET, POST, PUT, DELETE)
* URL
* Headers
* Body (for POST/PUT requests)

---

## 4. What is a Response (`res`)?

A **response** is the message sent back by the server after processing the request.

A response usually contains:

* Status code
* Headers
* Response body (data)

Example:

```
Hello Backend!
```

or

```json
{
  "message": "Task created successfully"
}
```

---

# HTTP Methods

## GET

Used to **read or fetch data**.

Example:

```
GET /tasks
```

Returns all tasks.

---

## POST

Used to **create new data**.

Example:

```
POST /tasks
```

Creates a new task.

---

## PUT

Used to **update existing data**.

Example:

```
PUT /tasks/1
```

Updates task with ID 1.

---

## DELETE

Used to **delete data**.

Example:

```
DELETE /tasks/1
```

Deletes task with ID 1.

---

# Common Status Codes

| Status Code                   | Meaning                                             |
| ----------------------------- | --------------------------------------------------- |
| **200 OK**                    | Request completed successfully.                     |
| **201 Created**               | A new resource was created successfully.            |
| **400 Bad Request**           | The request sent by the client is invalid.          |
| **401 Unauthorized**          | User is not authenticated.                          |
| **403 Forbidden**             | User is authenticated but does not have permission. |
| **404 Not Found**             | The requested resource was not found.               |
| **500 Internal Server Error** | Something went wrong on the server.                 |

---

# What are Headers?

Headers are **extra information** sent along with a request or response.

They help the client and server understand how to handle the data.

Examples:

* Content-Type
* Authorization
* Accept

Example:

```
Content-Type: application/json
```

This tells the client that the response contains JSON data.

---

# Quick Revision

* **HTTP Module** → Built-in Node.js module used to create HTTP servers.
* **HTTP Server** → Listens for requests and sends responses.
* **Request (`req`)** → Message sent from the client to the server.
* **Response (`res`)** → Message sent from the server back to the client.
* **GET** → Read data.
* **POST** → Create data.
* **PUT** → Update data.
* **DELETE** → Delete data.
* **Status Codes** → Tell the client whether the request succeeded or failed.
* **Headers** → Additional information about the request or response.
