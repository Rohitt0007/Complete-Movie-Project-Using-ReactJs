import { NavLink } from "react-router-dom";

const Card = ({ item }) => {
  const { Poster, Title, imdbID } = item;

  const fallBackImage =
    "https://images.pexels.com/photos/3589903/pexels-photo-3589903.jpeg?auto=compress&cs=tinysrgb&dpr=1&fit=crop&h=360&w=712";

  const finalPoster = imdbID === "tt18689424" ? fallBackImage : Poster;

  return (
    <div className="movie-card">
      <img src={finalPoster} alt={Title} className="card-image" />

      <div className="card-content">
        <h3>{Title}</h3>

        <NavLink to={`/movie/${btoa(imdbID)}`}>
          <button className="watch-btn">Watch Now</button>
        </NavLink>
      </div>
    </div>
  );
};

export default Card;
