const express = require("express");

const app = express();

// Home Route
app.get("/", (req, res) => {
    res.send("Cloud Attendance Management System Backend is Running!");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});