import { Link } from "react-router-dom";

function ItemCard({ item }) {
  return (
    <Link to={`/items/${item.id}`} className="card">
      <h2>{item.name}</h2>
      <p>{item.category}</p>
      <p>{item.year}</p>
    </Link>
  );
}

export default ItemCard;
