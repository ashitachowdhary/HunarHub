const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "hunarhub/public")));

let services = [];

// ADD SERVICE
app.post("/add-service", (req, res) => {
    const data = req.body;
    if (!data.name || !data.category || !data.service || !data.price) {
        return res.status(400).json({ message: "Please fill all required fields." });
    }
    data.id = Date.now();
    data.createdAt = new Date().toISOString();
    services.push(data);
    res.json({ message: "Service added successfully!" });
});

// GET ALL SERVICES
app.get("/services", (req, res) => {
    res.json([...services].reverse());
});

// GET ONE SERVICE
app.get("/services/:id", (req, res) => {
    let s = services.find(s => s.id == req.params.id);
    s ? res.json(s) : res.status(404).json({ message: "Not found" });
});

// DELETE SERVICE
app.delete("/services/:id", (req, res) => {
    let i = services.findIndex(s => s.id == req.params.id);
    if (i !== -1) {
        services.splice(i, 1);
        res.json({ message: "Deleted" });
    } else {
        res.status(404).json({ message: "Not found" });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});