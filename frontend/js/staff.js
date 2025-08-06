/**
 * Staff Management JavaScript
 * Handles all CRUD operations for staff management including:
 * - Adding new staff members via POST /api/staff/hire
 * - Updating staff contact information via PUT /api/staff/update
 * - Displaying all staff members via GET /api/staff/all
 * 
 * Author: Joshua Gates
 * Course: COMP214 - Final Project
 * Date: Summer 2025
 */

// Base URL for all API calls to the backend server
const API_BASE_URL = 'http://localhost:3000/api';

/**
 * Utility function to display user feedback messages
 * Creates a temporary message div that auto-removes after 5 seconds
 * @param {string} message - The message text to display
 * @param {string} type - Message type: 'success', 'error', or 'info' (default)
 */
function showMessage(message, type = 'info') {
    const messageArea = document.getElementById('messageArea');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    messageArea.appendChild(messageDiv);
    
    // Auto-remove message after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

/**
 * Utility function to format date strings for display
 * Converts database date strings to user-friendly format
 * @param {string} dateString - ISO date string from database
 * @returns {string} Formatted date string or 'N/A' if invalid
 */
function formatDate(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString();
}

/**
 * Event handler for adding new staff members
 * Processes the staff form and sends data to POST /api/staff/hire endpoint
 * Validates required fields and handles success/error responses
 */
document.getElementById('staffForm').addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevent default form submission
    
    // Extract form data into JavaScript object
    const formData = new FormData(e.target);
    const staffData = Object.fromEntries(formData.entries());
    
    try {
        // Send POST request to backend API to hire new staff
        const response = await fetch(`${API_BASE_URL}/staff/hire`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(staffData)
        });
        
        const result = await response.json();
        
        // Check if request was successful
        if (response.ok) {
            showMessage('Staff member added successfully!', 'success');
            e.target.reset(); // Clear the form
            loadStaffList(); // Refresh the staff list to show new member
        } else {
            showMessage(`Error: ${result.error}`, 'error');
        }
    } catch (error) {
        // Handle network or other errors
        showMessage(`Network error: ${error.message}`, 'error');
    }
});

/**
 * Event handler for updating existing staff contact information
 * Processes the update form and sends data to PUT /api/staff/update endpoint
 * Only sends non-empty fields to allow partial updates
 */
document.getElementById('updateStaffForm').addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevent default form submission
    
    // Extract form data into JavaScript object
    const formData = new FormData(e.target);
    const updateData = Object.fromEntries(formData.entries());
    
    // Remove empty values to allow partial updates (only send fields that have values)
    Object.keys(updateData).forEach(key => {
        if (updateData[key] === '') {
            delete updateData[key];
        }
    });
    
    try {
        // Send PUT request to backend API to update staff information
        const response = await fetch(`${API_BASE_URL}/staff/update`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updateData)
        });
        
        const result = await response.json();
        
        // Check if update was successful
        if (response.ok) {
            showMessage('Staff member updated successfully!', 'success');
            e.target.reset(); // Clear the form
            loadStaffList(); // Refresh the staff list to show updated information
        } else {
            showMessage(`Error: ${result.error}`, 'error');
        }
    } catch (error) {
        // Handle network or other errors
        showMessage(`Network error: ${error.message}`, 'error');
    }
});

/**
 * Function to retrieve and display all staff members from the database
 * Calls GET /api/staff/all endpoint and renders data in a formatted table
 * Handles loading states, empty results, and error conditions
 */
async function loadStaffList() {
    const staffListDiv = document.getElementById('staffList');
    
    try {
        // Show loading indicator while fetching data
        staffListDiv.innerHTML = '<p>Loading staff data...</p>';
        
        // Fetch all staff data from backend API
        const response = await fetch(`${API_BASE_URL}/staff/all`);
        const staffData = await response.json();
        
        if (response.ok) {
            // Handle case where no staff members exist
            if (staffData.length === 0) {
                staffListDiv.innerHTML = '<p>No staff members found.</p>';
                return;
            }
            
            // Create HTML table with staff data
            // Note: Database returns uppercase column names (STAFFNO, FNAME, etc.)
            let tableHTML = `
                <table>
                    <thead>
                        <tr>
                            <th>Staff No</th>
                            <th>Name</th>
                            <th>Position</th>
                            <th>Gender</th>
                            <th>Date of Birth</th>
                            <th>Salary</th>
                            <th>Branch No</th>
                            <th>Telephone</th>
                            <th>Mobile</th>
                            <th>Email</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            
            // Iterate through each staff member and create table rows
            staffData.forEach(staff => {
                tableHTML += `
                    <tr>
                        <td>${staff.STAFFNO || 'N/A'}</td>
                        <td>${staff.FNAME || ''} ${staff.LNAME || ''}</td>
                        <td>${staff.POSITION || 'N/A'}</td>
                        <td>${staff.SEX || 'N/A'}</td>
                        <td>${formatDate(staff.DOB)}</td>
                        <td>$${staff.SALARY ? parseFloat(staff.SALARY).toFixed(2) : 'N/A'}</td>
                        <td>${staff.BRANCHNO || 'N/A'}</td>
                        <td>${staff.TELEPHONE || 'N/A'}</td>
                        <td>${staff.MOBILE || 'N/A'}</td>
                        <td>${staff.EMAIL || 'N/A'}</td>
                    </tr>
                `;
            });
            
            tableHTML += '</tbody></table>';
            // Display the completed table in the DOM
            staffListDiv.innerHTML = tableHTML;
            
            showMessage(`Loaded ${staffData.length} staff members`, 'success');
        } else {
            // Handle API errors
            staffListDiv.innerHTML = '<p>Error loading staff data.</p>';
            showMessage(`Error: ${staffData.error}`, 'error');
        }
    } catch (error) {
        // Handle network or other errors
        staffListDiv.innerHTML = '<p>Error loading staff data.</p>';
        showMessage(`Network error: ${error.message}`, 'error');
    }
}

// Event listener for the "Load Staff List" button
document.getElementById('loadStaffBtn').addEventListener('click', loadStaffList);

// Automatically load staff list when the page loads
document.addEventListener('DOMContentLoaded', () => {
    loadStaffList(); // Initial load of staff data
});
