const express = require("express");

const app = express();

app.get("/status", (req, res) => {
    res.json({
        backend: "Running"
    });
});

app.listen(5000, () => {
    console.log("Backend running on port 5000");
});