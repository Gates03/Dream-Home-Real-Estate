/**
 * Staff Routes - Backend API endpoints for staff management
 * Handles all CRUD operations for DH_Staff table including:
 * - POST /api/staff/hire - Add new staff using staff_hire_sp stored procedure
 * - GET /api/staff/all - Retrieve all staff members
 * - PUT /api/staff/update - Update staff contact info using update_staff_contact_sp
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
 * POST /api/staff/hire
 * Adds a new staff member to the database using Oracle stored procedure
 * Calls staff_hire_sp with all required staff information
 * @route POST /api/staff/hire
 * @param {Object} req.body - Staff data (staffno, fname, lname, position, sex, dob, salary, branchno, telephone, mobile, email)
 * @returns {Object} Success message or error details
 */
router.post('/hire', async (req, res) => {
  // Extract all staff fields from request body using destructuring
  const {
    staffno, fname, lname, position,
    sex, dob, salary, branchno,
    telephone, mobile, email
  } = req.body;

  try {
    // Establish connection to Oracle database
    const connection = await oracledb.getConnection(dbConfig);

    // Execute Oracle stored procedure staff_hire_sp
    // Using PL/SQL block to call the procedure with bound parameters
    // Execute Oracle stored procedure staff_hire_sp
    // Using PL/SQL block to call the procedure with bound parameters
    const result = await connection.execute(
      `BEGIN
        staff_hire_sp(
          :staffno, :fname, :lname, :position, :sex,
          TO_DATE(:dob, 'YYYY-MM-DD'),
          :salary, :branchno, :telephone, :mobile, :email
        );
       END;`,
      {
        // Bind parameters to prevent SQL injection
        staffno, fname, lname, position, sex,
        dob, salary, branchno, telephone, mobile, email
      },
      { autoCommit: true } // Automatically commit the transaction
    );

    // Send success response to client
    res.status(200).json({ message: 'Staff hired successfully' });

    // Always close the database connection
    await connection.close();
  } catch (error) {
    // Log error details for debugging
    console.error('Error hiring staff:', error);
    // Send error response to client
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/staff/all
 * Retrieves all staff members from DH_Staff table
 * Returns complete staff information for display in frontend tables
 * @route GET /api/staff/all
 * @returns {Array} Array of staff objects with all fields
 */
router.get('/all', async (req, res) => {
  const oracledb = require('oracledb');
  const dbConfig = require('../db');

  try {
    // Establish connection to Oracle database
    const connection = await oracledb.getConnection(dbConfig);

    // Execute SELECT query to get all staff data
    // Using column names that match the database schema
    // Execute SELECT query to get all staff data
    // Using column names that match the database schema
    const result = await connection.execute(
      `SELECT Staffno, fname, lname, position, sex, dob, salary, Branchno, telephone, mobile, email
       FROM DH_Staff`,
      [], // No bind parameters needed for this query
      { outFormat: oracledb.OUT_FORMAT_OBJECT } // Return results as objects instead of arrays
    );

    // Always close the database connection
    await connection.close();
    // Send staff data array to client
    res.status(200).json(result.rows);
  } catch (err) {
    // Log error details for debugging
    console.error('Error fetching staff:', err);
    // Send error response to client
    res.status(500).json({ error: err.message });
  }
});

/**
 * PUT /api/staff/update
 * Updates staff contact information using Oracle stored procedure
 * Calls update_staff_contact_sp to modify salary, telephone, and email
 * @route PUT /api/staff/update
 * @param {Object} req.body - Update data (staffno required, salary, telephone, email optional)
 * @returns {Object} Success message or error details
 */
router.put('/update', async (req, res) => {
  // Extract update fields from request body
  const { staffno, salary, telephone, email } = req.body;

  // Validate required field - staffno is mandatory for identifying the record
  if (!staffno) {
    return res.status(400).json({ error: 'Staffno is required' });
  }

  try {
    // Establish connection to Oracle database
    const connection = await oracledb.getConnection(dbConfig);

    // Execute Oracle stored procedure update_staff_contact_sp
    // Using PL/SQL block to call the procedure with bound parameters
    // Execute Oracle stored procedure update_staff_contact_sp
    // Using PL/SQL block to call the procedure with bound parameters
    await connection.execute(
      `BEGIN
         update_staff_contact_sp(:staffno, :salary, :telephone, :email);
       END;`,
      { staffno, salary, telephone, email }, // Bind parameters to prevent SQL injection
      { autoCommit: true } // Automatically commit the transaction
    );

    // Always close the database connection
    await connection.close();
    // Send success response to client
    res.status(200).json({ message: 'Staff updated successfully via PL/SQL procedure' });
  } catch (err) {
    // Log error details for debugging
    console.error('Error updating staff:', err);
    // Send error response to client
    res.status(500).json({ error: err.message });
  }
});

// Export the router to be used in main application
module.exports = router;
