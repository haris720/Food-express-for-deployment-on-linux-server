import { useState } from "react";
import { useNavigate } from "react-router-dom";
import client from "../api/client";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

export default function Checkout() {
  const { cart, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState(user?.address || "");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");

  const deliveryFee = cart.restaurant?.deliveryFee || 0;
  const total = subtotal + deliveryFee;

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!address.trim()) {
      setError("Please enter a delivery address.");
      return;
    }
    setError("");
    setPlacing(true);
    try {
      const res = await client.post("/orders", {
        restaurant_id: cart.restaurant.id,
        items: cart.items.map((i) => ({ menu_item_id: i.id, quantity: i.quantity })),
        delivery_address: address,
        payment_method: paymentMethod,
      });
      clearCart();
      navigate(`/orders/${res.data.id}`, { state: { justPlaced: true } });
    } catch (err) {
      setError(err.response?.data?.detail || "Could not place order. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  if (!cart.items.length) {
    navigate("/cart");
    return null;
  }

  return (
    <div className="checkout-page">
      <h1>Checkout</h1>

      <div className="checkout-layout">
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          {error && <div className="alert alert-error">{error}</div>}

          <section className="checkout-section">
            <h3>Delivery Address</h3>
            <label className="field">
              <span>Where should we deliver?</span>
              <textarea
                rows={3}
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street address, apartment, city..."
              />
            </label>
          </section>

          <section className="checkout-section">
            <h3>Payment Method</h3>
            <div className="payment-options">
              {[
                { id: "cash", label: "Cash on Delivery", emoji: "💵" },
                { id: "card", label: "Credit / Debit Card", emoji: "💳" },
                { id: "wallet", label: "Digital Wallet", emoji: "📱" },
              ].map((opt) => (
                <label
                  key={opt.id}
                  className={`payment-option ${paymentMethod === opt.id ? "selected" : ""}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={opt.id}
                    checked={paymentMethod === opt.id}
                    onChange={() => setPaymentMethod(opt.id)}
                  />
                  <span className="payment-emoji">{opt.emoji}</span>
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </section>

          <button className="btn btn-primary btn-block" type="submit" disabled={placing}>
            {placing ? "Placing order..." : `Place Order · $${total.toFixed(2)}`}
          </button>
        </form>

        <div className="cart-summary">
          <h3>Order from {cart.restaurant?.name}</h3>
          {cart.items.map((item) => (
            <div className="summary-row" key={item.id}>
              <span>{item.quantity} × {item.name}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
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
        </div>
      </div>
    </div>
  );
}
