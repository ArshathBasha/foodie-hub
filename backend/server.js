
const express = require('express');
const db = require('./db');
const path = require('path');

const app = express();
app.use(express.json());

// Connect frontend files
app.use(express.static(path.join(__dirname, 'public')));

// Backend welcome route
app.get('/welcome', (req, res) => {
    res.send("Welcome to Foodie Hub Backend!");
});

// Get food items from MySQL
app.get('/menu', (req, res) => {
    db.query('SELECT * FROM menu', (err, results) => {
        if (err) {
            console.log(err);
            res.status(500).send("Database error");
        } else {
            res.json(results);
        }
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});


// Save customer order
app.post('/place-order', (req, res) => {

    const { customer_name, phone, total_amount } = req.body;

    const sql = `
        INSERT INTO orders (customer_name, phone, total_amount)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [customer_name, phone, total_amount], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({ message: "Order failed" });
        }

        res.json({
            message: "Order placed successfully!",
            orderId: result.insertId
        });

    });
});

