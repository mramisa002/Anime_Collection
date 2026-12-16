import { useState } from "react";
import { items } from "../data/items.js";
import ItemCard from "../components/ItemCard.jsx";

function Items() {
  // this page owns the search text
  const [search, setSearch] = useState("");

  const filtered = items.filter((item) =>
    item.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  return (
    <>
      <h1>Anime List</h1>
      <input
        type="search"
        className="search"
        placeholder="Search by name..."
        aria-label="Search by name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <p>Showing {filtered.length} of {items.length}</p>

      {filtered.length === 0 ? (
        <p>Nothing found. Try another name.</p>
      ) : (
        <div className="grid">
          {filtered.map((item) => (
            <ItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </>
  );
}

export default Items;
