import { FaSearch } from "react-icons/fa";
import "./App.css";
import Filters from "./components/filters.js";
import { DishList } from "./components/dishList";

function App() {
  return ( 
    <div className="App">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search dishes for your party..."
          className="search-input"
        />
        <span className="search-icon">
          <button className="search-button" type="button">
            <FaSearch />
          </button>
        </span>
      </div>
      <DishList />
    </div>
  );
}

export default App;
