/**
 * Branch Routes - Backend API endpoints for branch management
 * Handles operations for DH_Branch table including:
 * - GET /api/branch/address/:branchno - Get formatted address using Oracle function
 * - POST /api/branch/add - Add new branch using new_branch_sp stored procedure
 * - GET /api/branch/all - Retrieve all branches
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
 * GET /api/branch/address/:branchno
 * Retrieves formatted branch address using Oracle function
 * Calls get_branch_address_fn to format address as single string
 * @route GET /api/branch/address/:branchno
 * @param {string} req.params.branchno - Branch number to lookup
 * @returns {Object} Formatted address string or error details
 */
router.get('/address/:branchno', async (req, res) => {
  // Extract branch number from URL parameters
  const branchno = req.params.branchno;

  try {
    // Establish connection to Oracle database
    const connection = await oracledb.getConnection(dbConfig);

    // Execute Oracle function get_branch_address_fn
    // Function returns formatted address as concatenated string
    // Execute Oracle function get_branch_address_fn
    // Function returns formatted address as concatenated string
    const result = await connection.execute(
      `SELECT get_branch_address_fn(:branchno) AS address FROM dual`,
      { branchno }, // Bind parameter to prevent SQL injection
      { outFormat: oracledb.OUT_FORMAT_OBJECT } // Return results as objects
    );

    // Always close the database connection
    await connection.close();

    // Check if branch was found and address exists
    if (!result.rows.length || !result.rows[0].ADDRESS) {
      return res.status(404).json({ error: 'Branch not found' });
    }

    // Send formatted address to client
    res.status(200).json({ address: result.rows[0].ADDRESS });
  } catch (err) {
    // Log error details for debugging
    console.error('Error fetching branch address:', err);
    // Send error response to client
    res.status(500).json({ error: err.message });
  }
});

/**
 * POST /api/branch/add
 * Adds a new branch to the database using Oracle stored procedure
 * Calls new_branch_sp with all required branch information
 * @route POST /api/branch/add
 * @param {Object} req.body - Branch data (branchno, street, city, postcode all required)
 * @returns {Object} Success message or error details
 */
router.post('/add', async (req, res) => {
  // Extract all branch fields from request body
  const { branchno, street, city, postcode } = req.body;

  // Validate all required fields - all are mandatory for branch creation
  if (!branchno || !street || !city || !postcode ) {
    return res.status(400).json({ error: 'Missing required branch fields' });
  }

  try {
    // Establish connection to Oracle database
    const connection = await oracledb.getConnection(dbConfig);

    // Execute Oracle stored procedure new_branch_sp
    // Using PL/SQL block to call the procedure with bound parameters
    // Execute Oracle stored procedure new_branch_sp
    // Using PL/SQL block to call the procedure with bound parameters
    await connection.execute(
      `BEGIN
         new_branch_sp(:branchno, :street, :city, :postcode);
       END;`,
      { branchno, street, city, postcode }, // Bind parameters to prevent SQL injection
      { autoCommit: true } // Automatically commit the transaction
    );

    // Always close the database connection
    await connection.close();
    // Send success response to client
    res.status(200).json({ message: 'Branch added successfully' });
  } catch (err) {
    // Log error details for debugging
    console.error('Error adding branch:', err);
    // Send error response to client
    res.status(500).json({ error: err.message });
  }
});

/**
 * GET /api/branch/all
 * Retrieves all branches from DH_Branch table
 * Returns complete branch information for display in frontend tables
 * @route GET /api/branch/all
 * @returns {Array} Array of branch objects with all fields
 */
router.get('/all', async (req, res) => {
  try {
    // Establish connection to Oracle database
    const connection = await oracledb.getConnection(dbConfig);

    // Execute SELECT query to get all branch data
    // Using column names that match the database schema
    const result = await connection.execute(
      `SELECT branchno, street, city, postcode FROM DH_Branch`,
      [], // No bind parameters needed for this query
      { outFormat: oracledb.OUT_FORMAT_OBJECT } // Return results as objects instead of arrays
    );

    // Always close the database connection
    await connection.close();
    // Send branch data array to client
    res.status(200).json(result.rows);
  } catch (err) {
    // Log error details for debugging
    console.error('Error fetching branches:', err);
    // Send error response to client
    res.status(500).json({ error: err.message });
  }
});

// Export the router to be used in main application
module.exports = router;
