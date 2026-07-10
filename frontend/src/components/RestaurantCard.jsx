import { Link } from "react-router-dom";

export default function RestaurantCard({ restaurant }) {
  return (
    <Link to={`/restaurants/${restaurant.id}`} className="restaurant-card">
      <div className="restaurant-banner" style={{ background: restaurant.banner_color }}>
        <span>{restaurant.image_emoji}</span>
        {restaurant.is_featured && <span className="featured-badge">Featured</span>}
      </div>
      <div className="restaurant-card-body">
        <div className="restaurant-card-top">
          <h3>{restaurant.name}</h3>
          <span className="rating">★ {restaurant.rating.toFixed(1)}</span>
        </div>
        <p className="restaurant-cuisine">{restaurant.cuisine} · {restaurant.location}</p>
        <div className="restaurant-meta">
          <span>⏱ {restaurant.delivery_time_minutes} min</span>
          <span>🚴 ${restaurant.delivery_fee.toFixed(2)} delivery</span>
        </div>
      </div>
    </Link>
  );
}
