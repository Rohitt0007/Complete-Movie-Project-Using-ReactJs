import {NavLink} from "react-router-dom"

const Header = () => {
  return (
    <div>
      <header className="header">
        <nav className="nav">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Home
          </NavLink>
          <NavLink
            to="/movie"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            Movie
          </NavLink>
          <NavLink
            to="/signin"
            className={({ isActive }) =>
              isActive ? "nav-link active" : "nav-link"
            }
          >
            SignIn
          </NavLink>
        </nav>
      </header>
    </div>
  );
}

export default Header