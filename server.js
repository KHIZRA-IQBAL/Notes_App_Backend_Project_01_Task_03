const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(express.json()); // JSON data handle karne ke liye
app.use(cors()); // Frontend access ke liye (agar zaroorat ho)

// Database Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.error('❌ Database Connection Error:', err));

// Routes
// Task 2: Auth & User Routes
app.use('/api/auth', require('./routes/userRoutes')); 

// Task 3: Notes Routes
app.use('/api/notes', require('./routes/noteRoutes'));

// Default Route for checking
app.use('/', (req, res) => {
    res.send('Notes App Backend is Running...');
});

// Port Configuration
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is flying on port ${PORT}`);
});