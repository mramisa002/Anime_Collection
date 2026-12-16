import { NavLink } from "react-router-dom";

// NavLink adds the class "active" to the link of the current page
function Navbar() {
  return (
    <nav className="navbar">
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/items">Anime</NavLink>
      <NavLink to="/about">About</NavLink>
    </nav>
  );
}

export default Navbar;
