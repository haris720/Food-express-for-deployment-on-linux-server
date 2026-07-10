import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Cart() {
  const { cart, updateQuantity, removeItem, subtotal, clearCart } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const deliveryFee = cart.restaurant?.deliveryFee || 0;
  const total = subtotal + (cart.items.length ? deliveryFee : 0);
  const meetsMinimum = !cart.restaurant || subtotal >= cart.restaurant.minOrder;

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate("/login", { state: { from: { pathname: "/checkout" } } });
      return;
    }
    navigate("/checkout");
  };

  if (cart.items.length === 0) {
    return (
      <div className="empty-state page-empty">
        <span>🛒</span>
        <p>Your cart is empty.</p>
        <Link to="/" className="btn btn-primary">Browse restaurants</Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h1>Your Cart</h1>
      <p className="cart-restaurant-name">From <strong>{cart.restaurant?.name}</strong></p>

      <div className="cart-layout">
        <div className="cart-items">
          {cart.items.map((item) => (
            <div className="cart-item" key={item.id}>
              <div className="cart-item-emoji">{item.image_emoji}</div>
              <div className="cart-item-info">
                <h4>{item.name}</h4>
                <span className="cart-item-price">${item.price.toFixed(2)}</span>
              </div>
              <div className="quantity-control">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
              </div>
              <div className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</div>
              <button className="remove-btn" onClick={() => removeItem(item.id)}>✕</button>
            </div>
          ))}

          <button className="btn btn-ghost clear-cart-btn" onClick={clearCart}>
            Clear cart
          </button>
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery fee</span>
            <span>${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          {!meetsMinimum && (
            <p className="min-order-warning">
              Minimum order is ${cart.restaurant.minOrder.toFixed(2)}. Add ${(cart.restaurant.minOrder - subtotal).toFixed(2)} more to check out.
            </p>
          )}

          <button
            className="btn btn-primary btn-block"
            disabled={!meetsMinimum}
            onClick={handleCheckout}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
}
