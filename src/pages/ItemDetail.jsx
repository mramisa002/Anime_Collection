import { Link, useParams } from "react-router-dom";
import { items } from "../data/items.js";

function ItemDetail() {
  const { id } = useParams(); // id is text, for example "1"
  const item = items.find((i) => i.id === Number(id));

  // bad id such as /items/999 or /items/abc
  if (!item) {
    return (
      <>
        <h1>Anime not found</h1>
        <p>There is no anime with the id "{id}".</p>
        <Link to="/items" className="button">Back to the list</Link>
      </>
    );
  }

  return (
    <div className="detail">
      <h1>{item.name}</h1>
      <p><strong>ID:</strong> {item.id}</p>
      <p><strong>Category:</strong> {item.category}</p>
      <p><strong>Year:</strong> {item.year}</p>
      <p><strong>Studio:</strong> {item.studio}</p>
      <Link to="/items" className="button">Back to the list</Link>
    </div>
  );
}

export default ItemDetail;
