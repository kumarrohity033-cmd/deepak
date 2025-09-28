const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname)));

// API routes
app.get('/api/products', (req, res) => {
    fs.readFile('products.json', 'utf8', (err, data) => {
        if (err) {
            res.status(500).send('Error reading products data');
            return;
        }
        res.json(JSON.parse(data));
    });
});

// Admin login
app.post('/admin/login', (req, res) => {
    const { username, password } = req.body;
    fs.readFile('users.json', 'utf8', (err, data) => {
        if (err) {
            res.status(500).send('Error reading user data');
            return;
        }
        const users = JSON.parse(data);
        const user = users.find(u => u.username === username && u.password === password);
        if (user) {
            res.json({ success: true });
        } else {
            res.json({ success: false });
        }
    });
});

// Add a product
app.post('/api/products/add', (req, res) => {
    const { category, product } = req.body;
    fs.readFile('products.json', 'utf8', (err, data) => {
        if (err) {
            res.status(500).send('Error reading products data');
            return;
        }
        const products = JSON.parse(data);
        products[category].push(product);
        fs.writeFile('products.json', JSON.stringify(products, null, 4), (err) => {
            if (err) {
                res.status(500).send('Error writing products data');
                return;
            }
            res.json({ success: true });
        });
    });
});

// Remove a product
app.post('/api/products/remove', (req, res) => {
    const { category, productName } = req.body;
    fs.readFile('products.json', 'utf8', (err, data) => {
        if (err) {
            res.status(500).send('Error reading products data');
            return;
        }
        const products = JSON.parse(data);
        products[category] = products[category].filter(p => p.name !== productName);
        fs.writeFile('products.json', JSON.stringify(products, null, 4), (err) => {
            if (err) {
                res.status(500).send('Error writing products data');
                return;
            }
            res.json({ success: true });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
