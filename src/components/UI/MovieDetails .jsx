import { useLoaderData } from "react-router-dom";
import Back from "../common/Back"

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

  return (
    <>
      <div className="back-wrapper">
        <Back />
      </div>
      <div className="movie-details">
        <div className="movie-card">
          <div className="movie-poster">
            <img src={Poster} alt={Title} />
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
    </>
  );
};

export default MovieDetails;