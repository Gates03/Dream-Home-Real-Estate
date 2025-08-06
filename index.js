/**
 * DreamHome Backend Server - Main Application Entry Point
 * Express.js server that provides REST API endpoints for DreamHome management system
 * Integrates with Oracle database and serves frontend static files
 * 
 * Features:
 * - Staff management API routes
 * - Branch management API routes  
 * - Client management API routes
 * - Static file serving for frontend
 * - CORS enabled for cross-origin requests
 * 
 * Author: Joshua Gates
 * Course: COMP214 - Final Project
 * Date: Summer 2025
 */

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

// Load environment variables from .env file
require('dotenv').config();

// Import route modules for different entities
const staffRoutes = require('./routes/staff');
const branchRoutes = require('./routes/branch');
const clientRoutes = require('./routes/client');

// Create Express application instance
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware Configuration
app.use(cors()); // Enable Cross-Origin Resource Sharing for frontend access
app.use(bodyParser.json()); // Parse JSON request bodies

// Serve static files from the frontend directory
// This allows the frontend HTML/CSS/JS files to be served by the same server
app.use(express.static(path.join(__dirname, 'frontend')));

// API Routes Configuration
app.use('/api/staff', staffRoutes); // All staff-related endpoints (POST /hire, GET /all, PUT /update)
app.use('/api/branch', branchRoutes); // All branch-related endpoints (GET /address/:id, POST /add, GET /all)
app.use('/api/client', clientRoutes); // All client-related endpoints (POST /add, GET /all, PUT /update)

// Serve the main page at root URL
// When users visit http://localhost:3000/, they get the frontend home page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

// Start the server and listen on specified port
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
