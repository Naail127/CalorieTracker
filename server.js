const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors()); // Allows your IDE's preview server to talk to this backend
app.use(express.json()); // Parses incoming JSON requests
app.use(express.static(path.join(__dirname, 'public'))); // Serves static files

// In-memory "database"
let foods = [];

// GET route: Send all foods to the frontend
app.get('/api/foods', (req, res) => {
    res.json(foods);
});

// POST route: Add a new food item
app.post('/api/foods', (req, res) => {
    const { name, calories } = req.body;

    // Basic validation
    if (!name || !calories) {
        return res.status(400).json({ error: 'Please provide both name and calories' });
    }

    const newFood = {
        id: Date.now(), // Generate a simple unique ID
        name: name,
        calories: Number(calories)
    };

    foods.push(newFood);
    res.status(201).json(newFood);
});

// DELETE route: Remove a food item
app.delete('/api/foods/:id', (req, res) => {
    const id = Number(req.params.id);
    foods = foods.filter(food => food.id !== id);
    res.json({ message: 'Deleted successfully' });
});

// Start the server
app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
});