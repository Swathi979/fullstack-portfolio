const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/projects", (req, res) => {
    res.json([
        {
            title: "Portfolio Website",
            description: "My portfolio project",
            tech: "HTML CSS JS Node"
        },
        {
            title: "Todo App",
            description: "Task manager app",
            tech: "JavaScript"
        }
    ]);
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});