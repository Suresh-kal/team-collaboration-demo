const express = require("express");

const app = express();

const PORT = 5000;

app.get("/status", (req, res) => {
    res.status(200).json({
        success: true,
        service: "Backend",
        status: "Running"
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Backend server running on port ${PORT}`);
});