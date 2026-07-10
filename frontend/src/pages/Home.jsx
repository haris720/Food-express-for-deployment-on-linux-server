import { useEffect, useState } from "react";
import client from "../api/client";
import RestaurantCard from "../components/RestaurantCard";

export default function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [cuisines, setCuisines] = useState([]);
  const [search, setSearch] = useState("");
  const [activeCuisine, setActiveCuisine] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    client.get("/restaurants/cuisines").then((res) => setCuisines(res.data)).catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = {};
    if (search) params.search = search;
    if (activeCuisine !== "All") params.cuisine = activeCuisine;

    const timeout = setTimeout(() => {
      client
        .get("/restaurants", { params })
        .then((res) => {
          setRestaurants(res.data);
          setError("");
        })
        .catch(() => setError("Could not load restaurants. Is the backend running?"))
        .finally(() => setLoading(false));
    }, 250);

    return () => clearTimeout(timeout);
  }, [search, activeCuisine]);

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-content">
          <h1>Craving something delicious?</h1>
          <p>Order from the best local restaurants, delivered fast to your door.</p>
          <div className="search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search restaurants or cuisines..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>
      </section>

      <section className="cuisine-filter">
        <button
          className={`chip ${activeCuisine === "All" ? "chip-active" : ""}`}
          onClick={() => setActiveCuisine("All")}
        >
          All
        </button>
        {cuisines.map((c) => (
          <button
            key={c}
            className={`chip ${activeCuisine === c ? "chip-active" : ""}`}
            onClick={() => setActiveCuisine(c)}
          >
            {c}
          </button>
        ))}
      </section>

      <section className="restaurant-list-section">
        <h2>{activeCuisine === "All" ? "All restaurants" : activeCuisine} {restaurants.length > 0 && <span className="count-badge">{restaurants.length}</span>}</h2>

        {error && <div className="alert alert-error">{error}</div>}

        {loading ? (
          <div className="grid-loading">Loading restaurants...</div>
        ) : restaurants.length === 0 ? (
          <div className="empty-state">
            <span>🍽️</span>
            <p>No restaurants match your search.</p>
          </div>
        ) : (
          <div className="restaurant-grid">
            {restaurants.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
