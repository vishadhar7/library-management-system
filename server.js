const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// In-Memory Databases (Resets when server restarts)
let users = []; // Stores registered users as objects: { username, password }
let books = [
    { title: "The Hobbit", author: "J.R.R. Tolkien" },
    { title: "1984", author: "George Orwell" }
];

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// --- AUTHENTICATION API ROUTES ---

// Registration Endpoint
app.post('/register', (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ error: "Username and password required." });
    }

    // Check if user already exists
    const userExists = users.find(u => u.username === username);
    if (userExists) {
        return res.status(400).json({ error: "Username already taken." });
    }

    // Save new user
    users.push({ username, password });
    res.status(201).json({ message: "Registration successful!" });
});

// Login Endpoint
app.post('/login', (req, res) => {
    const { username, password } = req.body;
    
    // Find user matching username and password
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        res.status(200).json({ message: "Login successful!" });
    } else {
        res.status(401).json({ error: "Invalid username or password." });
    }
});

// --- BOOKS API ROUTES ---
app.get('/books', (req, res) => {
    res.json(books);
});

app.post('/books', (req, res) => {
    const { title, author } = req.body;
    if (title && author) {
        books.push({ title, author });
        res.status(201).json({ message: "Book saved successfully!" });
    } else {
        res.status(400).json({ error: "Missing title or author." });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at: http://localhost:${PORT}`);
});