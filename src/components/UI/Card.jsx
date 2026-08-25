import { NavLink } from "react-router-dom";


const Card = ({ item }) => {
  const { Poster, Title, imdbID } = item;

  const fallBackImage =
    "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80";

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
