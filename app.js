const express = require("express");
const basicAuth = require("basic-auth");
require("dotenv").config();

const app = express();

app.get("/", (req, res) => {
    res.send("Hello, world!");
});

app.get("/secret", (req, res) => {
    const user = basicAuth(req);

    if (!user || user.name !== process.env.USERNAME || user.pass !== process.env.PASSWORD) {
        res.set("WWW-Authenticate", "Basic realm='Secret'");
        return res.status(401).send("Access denied");
    }

    res.send(process.env.SECRET_MESSAGE);
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});