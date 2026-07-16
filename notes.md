# Node.js Basics

## What is require()?

`require()` loads a module and returns it so we can use its functions.

Examples:

```javascript
const http = require("http");
const express = require("express");
const math = require("./math");
```

---

## What is the HTTP module?

The HTTP module is a built-in Node.js module used to create HTTP servers and handle HTTP requests and responses.

---

## What does createServer() do?

`createServer()` creates a server object.

It does not start the server.

---

## What does listen() do?

`listen(port)` starts the server and waits for incoming requests on the given port.

Example:

```javascript
server.listen(3000);
```

The server is now listening on port 3000.