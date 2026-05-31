const apiKey = "7e7fdfa3";

const movieInput = document.getElementById("movie-input");
const searchBtn = document.getElementById("search-btn");

const poster = document.getElementById("poster");
const title = document.getElementById("title");
const year = document.getElementById("year");
const genre = document.getElementById("genre");
const rating = document.getElementById("rating");
const plot = document.getElementById("plot");

async function getMovie() {

    const movieName = movieInput.value.trim();
    title.textContent = "Loading...";
year.textContent = "";
genre.textContent = "";
rating.textContent = "";
plot.textContent = "Fetching movie details...";
poster.src = "https://via.placeholder.com/300x450?text=No+Poster";    if(movieName === ""){
        alert("Please enter a movie name");
        return;
    }

    const url =
    `https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        console.log(data);
if(data.Response === "False"){

    poster.src = "";

    title.textContent = "Movie Not Found";

    year.textContent = "";

    genre.textContent = "";

    rating.textContent = "";

    plot.textContent =
    "Please try another movie name.";

    return;
}
poster.src = data.Poster;

title.textContent = data.Title;

year.textContent = "Year: " + data.Year;

genre.textContent = "Genre: " + data.Genre;

rating.textContent = "IMDb Rating: " + data.imdbRating;

plot.textContent = data.Plot;

    }
    catch(error){

        console.log(error);

        alert("Something went wrong");

    }
}

searchBtn.addEventListener("click", getMovie);
movieInput.addEventListener("keypress", function(event){

    if(event.key === "Enter"){

        getMovie();

    }

});