/**
 * Client Management JavaScript
 * Handles all CRUD operations for client management including:
 * - Adding new clients via POST /api/client/add
 * - Updating client information via PUT /api/client/update
 * - Displaying all clients via GET /api/client/all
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
 * Event handler for adding new clients
 * Processes the client form and sends data to POST /api/client/add endpoint
 * Validates required fields and handles success/error responses
 * Removes empty fields to allow optional data
 */
document.getElementById('clientForm').addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevent default form submission
    
    // Extract form data into JavaScript object
    const formData = new FormData(e.target);
    const clientData = Object.fromEntries(formData.entries());
    
    // Remove empty values to allow optional fields (only send fields that have values)
    Object.keys(clientData).forEach(key => {
        if (clientData[key] === '') {
            delete clientData[key];
        }
    });
    
    try {
        // Send POST request to backend API to add new client
        const response = await fetch(`${API_BASE_URL}/client/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(clientData)
        });
        
        const result = await response.json();
        
        // Check if request was successful
        if (response.ok) {
            showMessage('Client added successfully!', 'success');
            e.target.reset(); // Clear the form
            loadClientList(); // Refresh the client list to show new client
        } else {
            showMessage(`Error: ${result.error}`, 'error');
        }
    } catch (error) {
        // Handle network or other errors
        showMessage(`Network error: ${error.message}`, 'error');
    }
});

/**
 * Event handler for updating existing client information
 * Processes the update form and sends data to PUT /api/client/update endpoint
 * Only sends non-empty fields to allow partial updates
 */
document.getElementById('updateClientForm').addEventListener('submit', async (e) => {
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
        // Send PUT request to backend API to update client information
        const response = await fetch(`${API_BASE_URL}/client/update`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updateData)
        });
        
        const result = await response.json();
        
        // Check if update was successful
        if (response.ok) {
            showMessage('Client updated successfully!', 'success');
            e.target.reset(); // Clear the form
            loadClientList(); // Refresh the client list to show updated information
        } else {
            showMessage(`Error: ${result.error}`, 'error');
        }
    } catch (error) {
        // Handle network or other errors
        showMessage(`Network error: ${error.message}`, 'error');
    }
});

/**
 * Function to retrieve and display all clients from the database
 * Calls GET /api/client/all endpoint and renders data in a formatted table
 * Handles loading states, empty results, and error conditions
 */
async function loadClientList() {
    const clientListDiv = document.getElementById('clientList');
    
    try {
        // Show loading indicator while fetching data
        clientListDiv.innerHTML = '<p>Loading client data...</p>';
        
        // Fetch all client data from backend API
        const response = await fetch(`${API_BASE_URL}/client/all`);
        const clientData = await response.json();
        
        if (response.ok) {
            // Handle case where no clients exist
            if (clientData.length === 0) {
                clientListDiv.innerHTML = '<p>No clients found.</p>';
                return;
            }
            
            // Create HTML table with client data
            // Note: Database returns uppercase column names (CLIENTNO, FNAME, etc.)
            let tableHTML = `
                <table>
                    <thead>
                        <tr>
                            <th>Client No</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Telephone</th>
                            <th>Street</th>
                            <th>City</th>
                            <th>Email</th>
                            <th>Preferred Type</th>
                            <th>Max Rent</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            
            // Iterate through each client and create table rows
            clientData.forEach(client => {
                tableHTML += `
                    <tr>
                        <td>${client.CLIENTNO || 'N/A'}</td>
                        <td>${client.FNAME || 'N/A'}</td>
                        <td>${client.LNAME || 'N/A'}</td>
                        <td>${client.TELNO || 'N/A'}</td>
                        <td>${client.STREET || 'N/A'}</td>
                        <td>${client.CITY || 'N/A'}</td>
                        <td>${client.EMAIL || 'N/A'}</td>
                        <td>${client.PREFTYPE || 'N/A'}</td>
                        <td>$${client.MAXRENT ? parseFloat(client.MAXRENT).toFixed(2) : 'N/A'}</td>
                    </tr>
                `;
            });
            
            tableHTML += '</tbody></table>';
            // Display the completed table in the DOM
            clientListDiv.innerHTML = tableHTML;
            
            showMessage(`Loaded ${clientData.length} clients`, 'success');
        } else {
            // Handle API errors
            clientListDiv.innerHTML = '<p>Error loading client data.</p>';
            showMessage(`Error: ${clientData.error}`, 'error');
        }
    } catch (error) {
        // Handle network or other errors
        clientListDiv.innerHTML = '<p>Error loading client data.</p>';
        showMessage(`Network error: ${error.message}`, 'error');
    }
}

// Event listener for the "Load Client List" button
document.getElementById('loadClientsBtn').addEventListener('click', loadClientList);

// Automatically load client list when the page loads
document.addEventListener('DOMContentLoaded', () => {
    loadClientList(); // Initial load of client data
});
