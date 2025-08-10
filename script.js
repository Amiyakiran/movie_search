
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const movieDetails = document.getElementById("movieDetails");

searchButton.addEventListener("click", searchMovie);

async function searchMovie() {
    const searchTerm = searchInput.value.trim();
    if (searchTerm !== "") {
        const apiKey = "fa1c9c03"; // Replace with your actual API key
        const apiUrl = `http://www.omdbapi.com/?apikey=${apiKey}&t=${encodeURIComponent(searchTerm)}`;
        
        try {
            const response = await fetch(apiUrl);
            const data = await response.json();
            
            if (data.Response === "True") {
                displayMovieDetails(data);
            } else {
                movieDetails.innerHTML = "<p>Movie not found</p>";
            }
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }
}

function displayMovieDetails(movieData) {
    const detailsHTML = `
        <h2>${movieData.Title} (${movieData.Year})</h2>
        <p><strong>Plot:</strong> ${movieData.Plot}</p>
        <p><strong>Director:</strong> ${movieData.Director}</p>
        <p><strong>Actors:</strong> ${movieData.Actors}</p>
        <p><strong>Ratings:</strong></p>
        <ul>
            ${movieData.Ratings.map(rating => `<li>${rating.Source}: ${rating.Value}</li>`).join("")}
        </ul>
    `;
    
    movieDetails.innerHTML = detailsHTML;
}
