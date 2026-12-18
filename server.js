const express = require('express');
const session = require('express-session');
const path = require('path');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const customerRoutes = require('./routes/customers');
const salesRoutes = require('./routes/sales');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware setup
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Express Session configuration
app.use(
    session({
        secret: process.env.SESSION_SECRET || 'sports_shop_secret_key_2026',
        resave: false,
        saveUninitialized: false,
        cookie: {
            maxAge: 1000 * 60 * 60 * 8, // 8 hours session
            httpOnly: true
        }
    })
);

// Serve Static Frontend Files from public directory
app.use(express.static(path.join(__dirname, 'public')));

// Register API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/sales', salesRoutes);

// Fallback Route to serve index page
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start Server
app.listen(PORT, () => {
    console.log(`================================================`);
    console.log(` Sports Shop Management System running on:`);
    console.log(` http://localhost:${PORT}`);
    console.log(`================================================`);
});