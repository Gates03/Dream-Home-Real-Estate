/**
 * Client Routes - Backend API endpoints for client management
 * Handles all CRUD operations for DH_Client table including:
 * - POST /api/client/add - Add new client using client_insert_sp stored procedure
 * - GET /api/client/all - Retrieve all clients
 * - PUT /api/client/update - Update client info using client_update_sp
 * 
 * Author: Joshua Gates
 * Course: COMP214 - Final Project
 * Date: Summer 2025
 */

const express = require('express');
const router = express.Router();
const oracledb = require('oracledb');
const dbConfig = require('../db');

/**
 * POST /api/client/add
 * Adds a new client to the database using Oracle stored procedure
 * Calls client_insert_sp with all client information
 * @route POST /api/client/add
 * @param {Object} req.body - Client data (clientno, fname, lname required; others optional)
 * @returns {Object} Success message or error details
 */
router.post('/add', async (req, res) => {
  // Extract all client fields from request body using destructuring
  const {
    clientno, fname, lname, telno,
    street, city, email, preftype, maxrent
  } = req.body;

  // Basic validation for required fields
  if (!clientno || !fname || !lname) {
    return res.status(400).json({ error: 'clientno, fname, and lname are required.' });
  }

  try {
    // Establish connection to Oracle database
    const connection = await oracledb.getConnection(dbConfig);

    // Execute Oracle stored procedure client_insert_sp
    // Using PL/SQL block to call the procedure with bound parameters
    // Execute Oracle stored procedure client_insert_sp
    // Using PL/SQL block to call the procedure with bound parameters
    await connection.execute(
      `BEGIN
         client_insert_sp(
           :clientno, :fname, :lname, :telno, :street, :city,
           :email, :preftype, :maxrent
         );
       END;`,
      {
        // Bind parameters to prevent SQL injection
        clientno, fname, lname, telno, street, city,
        email, preftype, maxrent
      },
      { autoCommit: true } // Automatically commit the transaction
    );

    // Always close the database connection
    await connection.close();
    // Send success response to client
    res.status(200).json({ message: 'Client added successfully' });
  } catch (err) {
    // Log error details for debugging
    console.error('Error adding client:', err);
    // Send error response to client
    res.status(500).json({ error: err.message });
  }
});

/**
 * GET /api/client/all
 * Retrieves all clients from DH_Client table
 * Returns complete client information for display in frontend tables
 * @route GET /api/client/all
 * @returns {Array} Array of client objects with all fields
 */
router.get('/all', async (req, res) => {
  try {
    // Establish connection to Oracle database
    const connection = await oracledb.getConnection(dbConfig);

    // Execute SELECT query to get all client data
    // Using column names that match the database schema
    // Execute SELECT query to get all client data
    // Using column names that match the database schema
    const result = await connection.execute(
      `SELECT clientno, fname, lname, telno, street, city, email, preftype, maxrent
       FROM DH_Client`,
      [], // No bind parameters needed for this query
      { outFormat: oracledb.OUT_FORMAT_OBJECT } // Return results as objects instead of arrays
    );

    // Always close the database connection
    await connection.close();
    // Send client data array to client
    res.status(200).json(result.rows);
  } catch (err) {
    // Log error details for debugging
    console.error('Error fetching clients:', err);
    // Send error response to client
    res.status(500).json({ error: err.message });
  }
});

/**
 * PUT /api/client/update
 * Updates client information using Oracle stored procedure
 * Calls client_update_sp to modify telephone, email, and maxrent
 * @route PUT /api/client/update
 * @param {Object} req.body - Update data (clientno required, telno, email, maxrent optional)
 * @returns {Object} Success message or error details
 */
router.put('/update', async (req, res) => {
  // Extract update fields from request body
  const { clientno, telno, email, maxrent } = req.body;

  // Validate required field - clientno is mandatory for identifying the record
  if (!clientno) {
    return res.status(400).json({ error: 'clientno is required' });
  }

  try {
    // Establish connection to Oracle database
    const connection = await oracledb.getConnection(dbConfig);

    // Execute Oracle stored procedure client_update_sp
    // Using PL/SQL block to call the procedure with bound parameters
    // Execute Oracle stored procedure client_update_sp
    // Using PL/SQL block to call the procedure with bound parameters
    await connection.execute(
      `BEGIN
         client_update_sp(:clientno, :telno, :email, :maxrent);
       END;`,
      { clientno, telno, email, maxrent }, // Bind parameters to prevent SQL injection
      { autoCommit: true } // Automatically commit the transaction
    );

    // Always close the database connection
    await connection.close();
    // Send success response to client
    res.status(200).json({ message: 'Client updated successfully' });
  } catch (err) {
    // Log error details for debugging
    console.error('Error updating client:', err);
    // Send error response to client
    res.status(500).json({ error: err.message });
  }
});

// Export the router to be used in main application
module.exports = router;
