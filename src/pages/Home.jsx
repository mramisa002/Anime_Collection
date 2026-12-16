import { Link } from "react-router-dom";
import { items } from "../data/items.js";

function Home() {
  return (
    <>
      <h1>Welcome to My Anime Collection</h1>
      <p>There are {items.length} anime in this collection.</p>
      <Link to="/items" className="button">See the list</Link>
    </>
  );
}

export default Home;
