import React, { useState } from "react";
import "./LostAndFound.css";

function LostAndFound() {
  const [search, setSearch] = useState("");

  const lostItems = [
    { id: 1, name: "Blue Water Bottle", category: "Bottle", location: "Library" },
    { id: 2, name: "Black Wallet", category: "Wallet", location: "Canteen" },
    { id: 3, name: "Red Notebook", category: "Stationery", location: "Classroom" },
    { id: 4, name: "White Earphones", category: "Electronics", location: "Hostel" },
    { id: 5, name: "Green Umbrella", category: "Umbrella", location: "Auditorium" },
    { id: 6, name: "Silver Keychain", category: "Keys", location: "Parking Lot" },
    { id: 7, name: "Blue Hoodie", category: "Clothing", location: "Sports Ground" },
    { id: 8, name: "Black Laptop Charger", category: "Electronics", location: "Computer Lab" },
  ];

  const filteredItems = lostItems.filter(
    (item) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="lost-found-container">
      <h2 className="page-title">Lost & Found</h2>
      <p className="sub-text">Find your belongings or report lost items easily</p>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search items..."
          className="search-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Items Grid */}
      <div className="items-grid">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <div className="item-card" key={item.id}>
              <div className="item-content">
                <h4>{item.name}</h4>
                <p><strong>Category:</strong> {item.category}</p>
                <p><strong>Location:</strong> {item.location}</p>
              </div>
            </div>
          ))
        ) : (
          <p className="no-items">No items found.</p>
        )}
      </div>
    </div>
  );
}

export default LostAndFound;
