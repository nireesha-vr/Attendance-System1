const express = require("express");

const app = express();

// Home route
app.get("/", (req, res) => {
    res.send("Cloud Attendance Management System");
});

// Start the server
app.listen(5000, () => {
    console.log("Server is running on http://localhost:5000");
});