const API_KEY = "bed8b588"; 

const searchBtn = document.getElementById("search-btn");
const movieInput = document.getElementById("movie-title");
const resultDiv = document.getElementById("search-result");

const navHome = document.getElementById("nav-home");
const navFav = document.getElementById("nav-favorites");
const mainSection = document.getElementById("main-section");
const favoritesSection = document.getElementById("favorites-section");
const favoritesList = document.getElementById("favorites-list");

navHome.addEventListener("click", () => {
    mainSection.classList.remove("d-none");
    favoritesSection.classList.add("d-none");
    navHome.classList.add("active");
    navFav.classList.remove("active");
});

navFav.addEventListener("click", () => {
    mainSection.classList.add("d-none");
    favoritesSection.classList.remove("d-none");
    navFav.classList.add("active");
    navHome.classList.remove("active");
    loadFavorites();
});

searchBtn.addEventListener("click", () => {
    const title = movieInput.value.trim();
    if (!title) return;

    fetch(`https://www.omdbapi.com/?t=${title}&apikey=${API_KEY}`)
        .then(res => res.json())
        .then(data => {
            if (data.Response === "False") {
                resultDiv.innerHTML = `<p class="text-danger">Filmas nerastas!</p>`;
                return;
            }

            displayMovie(data);
        });
});

function displayMovie(movie) {
    resultDiv.innerHTML = `
        <div class="movie-card">
            <h3>${movie.Title} (${movie.Year})</h3>
            <img src="${movie.Poster !== "N/A" ? movie.Poster : ""}" class="img-fluid mb-3">
            <p><strong>Žanras:</strong> ${movie.Genre}</p>
            <p><strong>Režisierius:</strong> ${movie.Director}</p>
            <p><strong>Aktoriai:</strong> ${movie.Actors}</p>
            <p><strong>Aprašymas:</strong> ${movie.Plot}</p>
            <p><strong>IMDb reitingas:</strong> ${movie.imdbRating}</p>

            <button class="btn btn-success" onclick='addToFavorites(${JSON.stringify(movie)})'>
                 Patinka
            </button>
        </div>
    `;
}

// itraukiama megstami filmai
function addToFavorites(movie) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (!favorites.some(m => m.imdbID === movie.imdbID)) {
        favorites.push(movie);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        alert("Filmas pridėtas į mėgstamus!");
    } else {
        alert("Šis filmas jau yra mėgstamuose.");
    }
}

function loadFavorites() {
    const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    favoritesList.innerHTML = "";

    favorites.forEach(movie => {
        const col = document.createElement("div");
        col.classList.add("col-md-4");

        col.innerHTML = `
            <div class="movie-card">
                <h5>${movie.Title}</h5>
                <img src="${movie.Poster !== "N/A" ? movie.Poster : ""}" class="img-fluid mb-3">
                <button class="btn btn-danger" onclick="removeFavorite('${movie.imdbID}')">
                    Pašalinti
                </button>
            </div>
        `;

        favoritesList.appendChild(col);
    });
}

function removeFavorite(id) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    favorites = favorites.filter(movie => movie.imdbID !== id);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    loadFavorites();
}
