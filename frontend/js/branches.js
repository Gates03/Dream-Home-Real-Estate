/**
 * Branch Management JavaScript
 * Handles all operations for branch management including:
 * - Adding new branches via POST /api/branch/add
 * - Getting branch addresses via GET /api/branch/address/:branchno
 * - Displaying all branches via GET /api/branch/all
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
 * Event handler for adding new branches
 * Processes the branch form and sends data to POST /api/branch/add endpoint
 * Validates required fields (branchno, street, city, postcode) and handles responses
 */
document.getElementById('branchForm').addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevent default form submission
    
    // Extract form data into JavaScript object
    const formData = new FormData(e.target);
    const branchData = Object.fromEntries(formData.entries());
    
    try {
        // Send POST request to backend API to add new branch
        const response = await fetch(`${API_BASE_URL}/branch/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(branchData)
        });
        
        const result = await response.json();
        
        // Check if request was successful
        if (response.ok) {
            showMessage('Branch added successfully!', 'success');
            e.target.reset(); // Clear the form
        } else {
            showMessage(`Error: ${result.error}`, 'error');
        }
    } catch (error) {
        // Handle network or other errors
        showMessage(`Network error: ${error.message}`, 'error');
    }
});

/**
 * Event handler for retrieving branch address by branch number
 * Processes the search form and calls GET /api/branch/address/:branchno endpoint
 * Uses the Oracle function get_branch_address_fn to retrieve formatted address
 */
document.getElementById('branchAddressForm').addEventListener('submit', async (e) => {
    e.preventDefault(); // Prevent default form submission
    
    // Extract branch number from form
    const formData = new FormData(e.target);
    const branchno = formData.get('branchno');
    const resultDiv = document.getElementById('branchAddressResult');
    
    try {
        // Show loading indicator while fetching data
        resultDiv.innerHTML = '<p>Loading branch address...</p>';
        
        // Send GET request to backend API to retrieve branch address
        const response = await fetch(`${API_BASE_URL}/branch/address/${branchno}`);
        const result = await response.json();
        
        // Check if request was successful
        if (response.ok) {
            // Display the formatted address returned by Oracle function
            resultDiv.innerHTML = `
                <h3>Branch Address</h3>
                <p><strong>Branch Number:</strong> ${branchno}</p>
                <p><strong>Address:</strong> ${result.address}</p>
            `;
            showMessage('Branch address retrieved successfully!', 'success');
        } else {
            resultDiv.innerHTML = `<p>Error: ${result.error}</p>`;
            showMessage(`Error: ${result.error}`, 'error');
        }
    } catch (error) {
        // Handle network or other errors
        resultDiv.innerHTML = '<p>Error retrieving branch address.</p>';
        showMessage(`Network error: ${error.message}`, 'error');
    }
});

// Clear result area when form is reset
document.getElementById('branchAddressForm').addEventListener('reset', () => {
    document.getElementById('branchAddressResult').innerHTML = '';
});

/**
 * Function to retrieve and display all branches from the database
 * Calls GET /api/branch/all endpoint and renders data in a formatted table
 * Handles loading states, empty results, and error conditions
 */
async function loadBranchList() {
    const branchListDiv = document.getElementById('branchList');
    
    try {
        // Show loading indicator while fetching data
        branchListDiv.innerHTML = '<p>Loading branch data...</p>';
        
        // Fetch all branch data from backend API
        const response = await fetch(`${API_BASE_URL}/branch/all`);
        const branchData = await response.json();
        
        if (response.ok) {
            // Handle case where no branches exist
            if (branchData.length === 0) {
                branchListDiv.innerHTML = '<p>No branches found.</p>';
                return;
            }
            
            // Create HTML table with branch data
            // Note: Database returns uppercase column names (BRANCHNO, STREET, etc.)
            let tableHTML = `
                <table>
                    <thead>
                        <tr>
                            <th>Branch No</th>
                            <th>Street</th>
                            <th>City</th>
                            <th>Postal Code</th>
                        </tr>
                    </thead>
                    <tbody>
            `;
            
            // Iterate through each branch and create table rows
            branchData.forEach(branch => {
                tableHTML += `
                    <tr>
                        <td>${branch.BRANCHNO || 'N/A'}</td>
                        <td>${branch.STREET || 'N/A'}</td>
                        <td>${branch.CITY || 'N/A'}</td>
                        <td>${branch.POSTCODE || 'N/A'}</td>
                    </tr>
                `;
            });
            
            tableHTML += '</tbody></table>';
            // Display the completed table in the DOM
            branchListDiv.innerHTML = tableHTML;
            
            showMessage(`Loaded ${branchData.length} branches`, 'success');
        } else {
            // Handle API errors
            branchListDiv.innerHTML = '<p>Error loading branch data.</p>';
            showMessage(`Error: ${branchData.error}`, 'error');
        }
    } catch (error) {
        // Handle network or other errors
        branchListDiv.innerHTML = '<p>Error loading branch data.</p>';
        showMessage(`Network error: ${error.message}`, 'error');
    }
}

// Event listener for the "Load Branch List" button
document.getElementById('loadBranchesBtn').addEventListener('click', loadBranchList);

// Automatically load branch list when the page loads
document.addEventListener('DOMContentLoaded', () => {
    loadBranchList(); // Initial load of branch data
});
