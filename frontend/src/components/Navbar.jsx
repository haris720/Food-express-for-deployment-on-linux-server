import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          <span className="brand-logo">🍔</span>
          <span className="brand-name">FoodExpress</span>
        </Link>

        <nav className="nav-links">
          <Link to="/">Restaurants</Link>
          {isAuthenticated && <Link to="/orders">My Orders</Link>}
        </nav>

        <div className="navbar-actions">
          <Link to="/cart" className="cart-link">
            <span className="cart-icon">🛒</span>
            {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
          </Link>

          {isAuthenticated ? (
            <div className="navbar-user">
              <Link to="/profile" className="navbar-username">
                Hi, {user?.full_name?.split(" ")[0] || "there"}
              </Link>
              <button className="btn btn-ghost" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <div className="navbar-user">
              <Link to="/login" className="btn btn-ghost">
                Log in
              </Link>
              <Link to="/register" className="btn btn-primary">
                Sign up
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
