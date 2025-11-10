// Get the search input element
const searchInput = document.querySelector('.search-bar');

// Function to handle search
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase(); // Get the search term and convert it to lowercase

    // Select all the movie cards for filtering
    const movieCards = document.querySelectorAll('.movie-card');

    // Loop through movie cards to hide/show based on the search term
    movieCards.forEach((card) => {
        const movieTitle = card.querySelector('h3').textContent.toLowerCase();

        // Check if the movie title contains the search term
        if (movieTitle.includes(searchTerm)) {
            card.style.display = 'block'; // Show the card
        } else {
            card.style.display = 'none'; // Hide the card
        }
    });
}

// Add an event listener to the search input
searchInput.addEventListener('input', handleSearch);
