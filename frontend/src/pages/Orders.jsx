import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import client from "../api/client";

const STATUS_LABELS = {
  placed: { label: "Order Placed", color: "#F2A007" },
  preparing: { label: "Preparing", color: "#FF5A1F" },
  on_the_way: { label: "On the way", color: "#1B4965" },
  delivered: { label: "Delivered", color: "#2E7D32" },
  cancelled: { label: "Cancelled", color: "#DC2626" },
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    client.get("/orders").then((res) => setOrders(res.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="page-loading">Loading your orders...</div>;

  if (orders.length === 0) {
    return (
      <div className="empty-state page-empty">
        <span>📦</span>
        <p>You haven't placed any orders yet.</p>
        <Link to="/" className="btn btn-primary">Browse restaurants</Link>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <h1>My Orders</h1>
      <div className="orders-list">
        {orders.map((order) => {
          const status = STATUS_LABELS[order.status] || STATUS_LABELS.placed;
          return (
            <Link to={`/orders/${order.id}`} className="order-card" key={order.id}>
              <div className="order-card-emoji">{order.restaurant_emoji}</div>
              <div className="order-card-info">
                <h4>{order.restaurant_name}</h4>
                <p>{order.items.length} item{order.items.length > 1 ? "s" : ""} · ${order.total.toFixed(2)}</p>
                <p className="order-date">{new Date(order.created_at).toLocaleString()}</p>
              </div>
              <span className="order-status" style={{ background: status.color }}>
                {status.label}
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
