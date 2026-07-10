import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import client from "../api/client";
import { useCart } from "../context/CartContext";

export default function RestaurantDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cart, addItem, itemCount } = useCart();

  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [addedItemId, setAddedItemId] = useState(null);

  useEffect(() => {
    setLoading(true);
    client
      .get(`/restaurants/${id}`)
      .then((res) => {
        setRestaurant(res.data);
        setError("");
      })
      .catch(() => setError("Restaurant not found."))
      .finally(() => setLoading(false));
  }, [id]);

  const categories = useMemo(() => {
    if (!restaurant) return [];
    return ["All", ...new Set(restaurant.menu_items.map((m) => m.category))];
  }, [restaurant]);

  const filteredItems = useMemo(() => {
    if (!restaurant) return [];
    if (activeCategory === "All") return restaurant.menu_items;
    return restaurant.menu_items.filter((m) => m.category === activeCategory);
  }, [restaurant, activeCategory]);

  const handleAdd = (menuItem) => {
    addItem(restaurant, menuItem);
    setAddedItemId(menuItem.id);
    setTimeout(() => setAddedItemId(null), 900);
  };

  if (loading) return <div className="page-loading">Loading menu...</div>;
  if (error || !restaurant) return <div className="page-loading">{error}</div>;

  return (
    <div className="restaurant-detail-page">
      <div className="restaurant-hero" style={{ background: restaurant.banner_color }}>
        <div className="restaurant-hero-inner">
          <span className="restaurant-hero-emoji">{restaurant.image_emoji}</span>
          <div>
            <h1>{restaurant.name}</h1>
            <p>{restaurant.description}</p>
            <div className="restaurant-hero-meta">
              <span>★ {restaurant.rating.toFixed(1)}</span>
              <span>⏱ {restaurant.delivery_time_minutes} min</span>
              <span>🚴 ${restaurant.delivery_fee.toFixed(2)} delivery</span>
              <span>📍 {restaurant.location}</span>
            </div>
            <p className="min-order-note">Minimum order ${restaurant.min_order.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <div className="menu-layout">
        <aside className="menu-categories">
          {categories.map((c) => (
            <button
              key={c}
              className={`menu-category-btn ${activeCategory === c ? "active" : ""}`}
              onClick={() => setActiveCategory(c)}
            >
              {c}
            </button>
          ))}
        </aside>

        <div className="menu-items">
          {filteredItems.map((item) => (
            <div className="menu-item-card" key={item.id}>
              <div className="menu-item-emoji">{item.image_emoji}</div>
              <div className="menu-item-info">
                <div className="menu-item-title-row">
                  <h4>{item.name}</h4>
                  {item.is_popular && <span className="tag tag-popular">Popular</span>}
                  {item.is_vegetarian && <span className="tag tag-veg">Veg</span>}
                </div>
                <p className="menu-item-desc">{item.description}</p>
                <div className="menu-item-bottom">
                  <span className="menu-item-price">${item.price.toFixed(2)}</span>
                  <button
                    className={`btn btn-small ${addedItemId === item.id ? "btn-success" : "btn-primary"}`}
                    onClick={() => handleAdd(item)}
                  >
                    {addedItemId === item.id ? "Added ✓" : "Add to cart"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {itemCount > 0 && (
        <button className="floating-cart-bar" onClick={() => navigate("/cart")}>
          <span>🛒 View cart · {itemCount} item{itemCount > 1 ? "s" : ""}</span>
          <span>${cart.items.reduce((s, i) => s + i.price * i.quantity, 0).toFixed(2)}</span>
        </button>
      )}
    </div>
  );
}
