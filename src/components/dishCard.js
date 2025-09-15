import { useState } from "react";
import "../App.css";

export function DishCard({
  dish,
  onClickIngredients,
  onReadMore,
  isAdded,
  onToggleAdd,
}) {
  const [isExpanded, setIsExpanded] = useState(false);

  const maxLength = 30;
  const isTruncated = dish.description.length > maxLength;
  const displayedText = isExpanded
    ? dish.description
    : dish.description.slice(0, maxLength) + (isTruncated ? "..." : "");

  function handleReadMore() {
    onReadMore(dish);
  }

  return (
    <div className="dish-card">
      <div className="dish-details">
        <h5>{dish.name}</h5>
        <p>
          {displayedText}
          {isTruncated && (
            <span className="read-more" onClick={handleReadMore}>
              Read more
            </span>
          )}
        </p>
        <button
          className="ingredients"
          onClick={() => onClickIngredients(dish)}
        >
          Ingredients
        </button>
      </div>
      <div className="image-container" style={{ position: "relative" }}>
        <img src={dish.image} alt={dish.name} className="dish-image" />
        <button
          onClick={onToggleAdd}
          style={{
            position: "absolute",
            bottom: "-10px",
            right: "30px",
            padding: "8px 12px",
            backgroundColor: "#fff",
            color: isAdded ? "red" : "green",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          {isAdded ? "Remove" : "Add +"}
        </button>
      </div>
    </div>
  );
}
