const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'recipes.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Helper function to read recipes
function readRecipes() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    return [];
  }
}

// Helper function to write recipes
function writeRecipes(recipes) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(recipes, null, 2), 'utf-8');
}

// ✅ Task 1: Add new recipe (POST)
app.post('/api/recipes', (req, res) => {
  const { title, ingredients, instructions, cookTime, difficulty } = req.body;

  // Validation
  if (!title || !ingredients || !instructions) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }

  const newRecipe = {
    id: Date.now(),  // Unique ID
    title,
    ingredients,
    instructions,
    cookTime: cookTime || '',
    difficulty: difficulty || 'medium'
  };

  const recipes = readRecipes();
  recipes.push(newRecipe);
  writeRecipes(recipes);

  res.status(201).json(newRecipe);
});

// ✅ Task 2: Get all recipes (GET)
app.get('/api/recipes', (req, res) => {
  try {
    const recipes = readRecipes();
    res.json(recipes);
  } catch (err) {
    res.status(500).json({ error: 'Could not read recipes.' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
