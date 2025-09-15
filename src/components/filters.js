import "../App.css";

export default function Filters({ activeFilter, setActiveFilter }) {
  function handleFilterClick(filter) {
    setActiveFilter(filter === activeFilter ? null : filter);
  }

  return (
    <ul className="filters">
      <button
        className="filter-item"
        onClick={() => handleFilterClick("STARTER")}
        style={{
          backgroundColor: activeFilter === "STARTER" ? "#FF941A" : "",color: activeFilter === "STARTER" ? "white" : "",
        }}
      >
        STARTER
      </button>
      <button
        className="filter-item"
        onClick={() => handleFilterClick("MAIN COURSE")}
        style={{
          backgroundColor: activeFilter === "MAIN COURSE" ? "#FF941A" : "",
          color: activeFilter === "MAIN COURSE" ? "white" : "",
        }}
      >
        Main Course
      </button>
      <button
        className="filter-item"
        onClick={() => handleFilterClick("DESSERT")}
        style={{
          backgroundColor: activeFilter === "DESSERT" ? "#FF941A" : "",
          color: activeFilter === "DESSERT" ? "white" : "",
        }}
      >
        Dessert
      </button>
      <button
        className="filter-item"
        onClick={() => handleFilterClick("SLIDES")}
        style={{
          backgroundColor: activeFilter === "SLIDES" ? "#FF941A" : "",
          color: activeFilter === "SLIDES" ? "white" : "",
        }}
      >
        Slides
      </button>
    </ul>
  );
}
