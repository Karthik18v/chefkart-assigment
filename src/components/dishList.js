import { useState } from "react";
import { DishCard } from "./dishCard";
import dishes from "./mockData.json";
import Filters from "./filters";
import "../App.css";

export function DishList() {
  const [selectedDish, setSelectedDish] = useState(null);
  const [addedDishes, setAddedDishes] = useState({});
  const [activeFilter, setActiveFilter] = useState(null); // Manage active filter here

  function openPopup(dish) {
    setSelectedDish(dish);
  }

  function closePopup() {
    setSelectedDish(null);
  }

  function toggleAdd(dishId) {
    setAddedDishes((prev) => ({
      ...prev,
      [dishId]: !prev[dishId],
    }));
  }

  console.log(activeFilter);

  // Filter dishes based on activeFilter
  const filteredDishes = activeFilter
    ? dishes.filter((dish) => dish.mealType === activeFilter)
    : dishes;

  return (
    <div>
      <Filters activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
      <ul className="dish-list">
        {filteredDishes.map((dish) => (
          <li key={dish.id}>
            <DishCard
              dish={dish}
              onClickIngredients={openPopup}
              onReadMore={openPopup}
              isAdded={!!addedDishes[dish.id]}
              onToggleAdd={() => toggleAdd(dish.id)}
            />
          </li>
        ))}
      </ul>

      {selectedDish && (
        <div className="popup-overlay" onClick={closePopup}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <img
              className="popup-image"
              src={selectedDish.image}
              alt={selectedDish.name}
            />
            <h4>{selectedDish.name}</h4>
            <p>{selectedDish.description}</p>
            <button onClick={() => toggleAdd(selectedDish.id)}>
              {addedDishes[selectedDish.id] ? "Remove" : "Add +"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
