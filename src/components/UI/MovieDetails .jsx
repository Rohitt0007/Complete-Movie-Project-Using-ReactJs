import { useLoaderData } from "react-router-dom";
import Back from "../common/Back";

const MovieDetails = () => {
  const movieData = useLoaderData();

  const {
    Actors,
    Poster,
    Title,
    imdbID,
    Year,
    Plot,
    Genre,
    Director,
    imdbRating,
  } = movieData;

  const fallBackImage =
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80";

  let finalPoster = Poster;

  if (imdbID === "tt18689424") {
    finalPoster = fallBackImage;
  }

  return (
    <div className="movie-details">
      <div className="back-wrapper">
        <Back />
      </div>

      <div className="movie-details-card">
        <div className="movie-poster">
          <img src={finalPoster} alt={Title} />
        </div>

        <div className="movie-info">
          <h1>{Title}</h1>

          <p>
            <strong>Year:</strong> {Year}
          </p>

          <p>
            <strong>IMDb ID:</strong> {imdbID}
          </p>

          <p>
            <strong>IMDb Rating:</strong> ⭐ {imdbRating}
          </p>

          <p>
            <strong>Genre:</strong> {Genre}
          </p>

          <p>
            <strong>Director:</strong> {Director}
          </p>

          <p>
            <strong>Actors:</strong> {Actors}
          </p>

          <p className="plot">
            <strong>Plot:</strong> {Plot}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
