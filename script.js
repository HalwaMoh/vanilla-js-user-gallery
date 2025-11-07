document.addEventListener('DOMContentLoaded', () => {
    const userContainer = document.getElementById('user-container');
    const loadingMessage = document.getElementById('loading-message');
    const API_URL = 'https://jsonplaceholder.typicode.com/users';

    // Helper function to generate the HTML for a single user card
    function createUserCardHTML(user) {
        return 
            <div class="bg-white p-6 rounded-xl shadow-xl transition duration-300 hover:shadow-2xl hover:scale-[1.01] border-t-4 border-blue-500">
                <h2 class="text-2xl font-bold text-gray-900 mb-1">
                    ${user.name}
                </h2>
                <p class="text-blue-600 mb-4 font-medium">@${user.username}</p>
                
                <div class="text-sm text-gray-600 space-y-2">
                    <p>
                        <span class="font-semibold text-gray-700">Email:</span> ${user.email}
                    </p>
                    <p>
                        <span class="font-semibold text-gray-700">Company:</span> ${user.company.name}
                    </p>
                    <p>
                        <span class="font-semibold text-gray-700">City:</span> ${user.address.city}
                    </p>
                </div>
            </div>
        ;
    }

    // Main function to fetch data and update the page
    async function fetchAndDisplayUsers() {
        try {
            // Show loading message
            loadingMessage.style.display = 'block'; 

            const response = await fetch(API_URL);
            if (!response.ok) {
                throw new Error(HTTP error! status: ${response.status});
            }
            const users = await response.json();
            
            // Hide loading message
            loadingMessage.style.display = 'none'; 
            
            // Map users array to an array of HTML strings, then join them
            let cardsHTML = users.map(createUserCardHTML).join('');
            
            // Inject all generated HTML into the main container
            userContainer.innerHTML = cardsHTML;

        } catch (error) {
            console.error("Error fetching data:", error);
            // Display an error message to the user
            userContainer.innerHTML = '<p class="col-span-full text-center text-red-600 font-bold">Failed to load data. See console for details.</p>';
        }
    }

    // Initiate the data fetching process when the script runs
    fetchAndDisplayUsers();
});