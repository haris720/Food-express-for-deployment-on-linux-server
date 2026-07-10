import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import client from "../api/client";

const STATUS_STEPS = ["placed", "preparing", "on_the_way", "delivered"];
const STATUS_LABELS = {
  placed: "Order Placed",
  preparing: "Preparing",
  on_the_way: "On the way",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function OrderDetail() {
  const { id } = useParams();
  const location = useLocation();
  const justPlaced = location.state?.justPlaced;

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client.get(`/orders/${id}`).then((res) => setOrder(res.data)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="page-loading">Loading order...</div>;
  if (!order) return <div className="page-loading">Order not found.</div>;

  const currentStepIndex = STATUS_STEPS.indexOf(order.status);

  return (
    <div className="order-detail-page">
      {justPlaced && (
        <div className="alert alert-success">
          🎉 Your order has been placed successfully!
        </div>
      )}

      <h1>Order #{order.id}</h1>
      <p className="order-restaurant-line">
        <span>{order.restaurant_emoji}</span> {order.restaurant_name} · {new Date(order.created_at).toLocaleString()}
      </p>

      {order.status !== "cancelled" && (
        <div className="status-tracker">
          {STATUS_STEPS.map((step, idx) => (
            <div key={step} className={`status-step ${idx <= currentStepIndex ? "done" : ""}`}>
              <div className="status-dot" />
              <span>{STATUS_LABELS[step]}</span>
            </div>
          ))}
        </div>
      )}

      <div className="order-detail-layout">
        <div className="order-detail-items">
          <h3>Items</h3>
          {order.items.map((item) => (
            <div className="summary-row" key={item.id}>
              <span>{item.quantity} × {item.name}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${order.subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Delivery fee</span>
            <span>${order.delivery_fee.toFixed(2)}</span>
          </div>
          <div className="summary-row summary-total">
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
          <hr />
          <p><strong>Deliver to:</strong> {order.delivery_address}</p>
          <p><strong>Payment:</strong> {order.payment_method}</p>
        </div>
      </div>

      <Link to="/orders" className="btn btn-ghost">← Back to my orders</Link>
    </div>
  );
}
