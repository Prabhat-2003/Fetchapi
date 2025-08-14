// Get DOM elements
const userContainer = document.getElementById('userContainer');
const reloadBtn = document.getElementById('reloadBtn');
const messageEl = document.getElementById('message');

// API URL
const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Function to fetch and display users
async function getUsers() {
    // Show loading
    messageEl.textContent = "Loading users...";
    messageEl.className = "";
    userContainer.innerHTML = "";

    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error("Failed to fetch data");
        }

        const users = await response.json();
        showUsers(users);
        
        // Show success message
        messageEl.textContent = `Loaded ${users.length} users successfully`;
        messageEl.className = "success";
        
    } catch (error) {
        console.error("Error:", error);
        messageEl.textContent = `Error: ${error.message}`;
        messageEl.className = "error";
    }
}

// Function to display users
function showUsers(users) {
    if (users.length === 0) {
        userContainer.innerHTML = "<p>No users found</p>";
        return;
    }

    users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = 'user-card';
        
        userCard.innerHTML = `
            <div class="user-name">${user.name}</div>
            <div class="user-email">${user.email}</div>
            <div class="user-address">
                <strong>Address:</strong> 
                ${user.address.street}, ${user.address.city}
            </div>
        `;

        userContainer.appendChild(userCard);
    });
}

// Event listeners
reloadBtn.addEventListener('click', getUsers);

// Load data when page loads
window.addEventListener('load', getUsers);