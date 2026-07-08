import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Package, ChevronLeft, ChevronRight, ShoppingBag, Eye, X } from "lucide-react";
import "../styles/page.css";

const STATUS_COLORS = {
  pending: "#fbbf24",
  processing: "#60a5fa",
  shipped: "#c084fc",
  delivered: "#4ade80",
  cancelled: "#ff6b6b",
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [page, setPage] = useState(1);
  const navigate = useNavigate();
  const itemsPerPage = 10;

  const getToken = () => {
    const info = JSON.parse(localStorage.getItem("userInfo") || "{}");
    return info.token;
  };

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = getToken();
        if (!token) {
          navigate("/login");
          return;
        }
        const res = await fetch("/api/orders/myorders", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setOrders(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Failed to fetch orders:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [navigate]);

  const paginatedOrders = orders.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  const totalPages = Math.ceil(orders.length / itemsPerPage);

  return (
    <div className="page-shell">
      <div className="page-card animate-in">
        <p className="page-eyebrow">My Account</p>
        <h1>My Orders</h1>

        {loading ? (
          <div style={{ padding: 24, textAlign: "center", color: "var(--muted-color)" }}>
            Loading orders...
          </div>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div style={{
              width: 56,
              height: 56,
              margin: "0 auto 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--surface-color)",
              border: "1px solid var(--border-light)",
              borderRadius: "50%",
              color: "var(--muted-lighter)",
            }}>
              <Package size={24} />
            </div>
            <h3 style={{ fontFamily: "var(--font-display)", marginBottom: 8, color: "var(--text-color)" }}>
              No orders yet
            </h3>
            <p style={{ color: "var(--muted-color)", marginBottom: 20 }}>
              Start shopping to see your orders here
            </p>
            <Link to="/shop" className="btn">
              <ShoppingBag size={16} />
              Browse Products
            </Link>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {paginatedOrders.map((order) => (
                <div
                  key={order._id}
                  style={{
                    background: "var(--surface-color)",
                    border: "1px solid var(--border-light)",
                    borderRadius: "var(--radius-sm)",
                    padding: 16,
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: 16,
                    flexWrap: "wrap",
                    cursor: "pointer",
                    transition: "border-color 0.2s",
                  }}
                  onClick={() => setSelectedOrder(order)}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = "rgba(255,122,26,0.2)"}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = "var(--border-light)"}
                >
                  <div>
                    <div style={{ fontFamily: "monospace", fontSize: "0.82rem", color: "var(--text-color)", marginBottom: 4 }}>
                      #{order._id.slice(-10).toUpperCase()}
                    </div>
                    <div style={{ fontSize: "0.82rem", color: "var(--muted-color)" }}>
                      {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "—"} · {order.items?.length || 0} {order.items?.length === 1 ? "item" : "items"}
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      background: `${STATUS_COLORS[order.status] || "#666"}18`,
                      color: STATUS_COLORS[order.status] || "#666",
                      textTransform: "capitalize",
                    }}>
                      {order.status}
                    </span>
                    <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--primary-color)", fontSize: "0.95rem" }}>
                      ${order.totalAmount?.toFixed(2)}
                    </span>
                    <Eye size={16} style={{ color: "var(--muted-lighter)", flexShrink: 0 }} />
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginTop: 24 }}>
                <button className="page-btn" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                  <ChevronLeft size={16} /> Previous
                </button>
                <span style={{ fontSize: "0.85rem", color: "var(--muted-color)" }}>
                  Page {page} of {totalPages}
                </span>
                <button className="page-btn" disabled={page >= totalPages} onClick={() => setPage((p) => p + 1)}>
                  Next <ChevronRight size={16} />
                </button>
              </div>
            )}
          </>
        )}
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div style={{
          position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000,
          display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
        }} onClick={() => setSelectedOrder(null)}>
          <div style={{
            background: "#121212", border: "1px solid var(--border-color)", borderRadius: 16,
            width: "100%", maxWidth: 520, maxHeight: "80vh", overflow: "auto", boxShadow: "var(--shadow-xl)",
          }} onClick={(e) => e.stopPropagation()}>
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "16px 20px", borderBottom: "1px solid var(--border-color)",
            }}>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: "1rem", color: "var(--text-color)" }}>
                Order #{selectedOrder._id.slice(-10).toUpperCase()}
              </h3>
              <button onClick={() => setSelectedOrder(null)} style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                width: 32, height: 32, background: "none", border: "1px solid var(--border-light)",
                borderRadius: 6, color: "var(--muted-color)", cursor: "pointer",
              }}>
                <X size={16} />
              </button>
            </div>

            <div style={{ padding: "16px 20px" }}>
              <div style={{ marginBottom: 16 }}>
                <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--muted-lighter)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
                  Order Info
                </div>
                <div style={{ fontSize: "0.85rem", color: "var(--muted-color)", marginBottom: 4 }}>
                  Status: <span style={{
                    padding: "2px 8px", borderRadius: 999, fontSize: "0.72rem", fontWeight: 600,
                    background: `${STATUS_COLORS[selectedOrder.status] || "#666"}18`,
                    color: STATUS_COLORS[selectedOrder.status] || "#666", marginLeft: 6,
                  }}>{selectedOrder.status}</span>
                </div>
                <div style={{ fontSize: "0.85rem", color: "var(--muted-color)", marginBottom: 4 }}>
                  Total: <strong style={{ color: "var(--primary-color)" }}>${selectedOrder.totalAmount?.toFixed(2)}</strong>
                </div>
                <div style={{ fontSize: "0.85rem", color: "var(--muted-color)", marginBottom: 4 }}>
                  Date: {selectedOrder.createdAt ? new Date(selectedOrder.createdAt).toLocaleString() : "—"}
                </div>
              </div>

              {selectedOrder.address && (
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--muted-lighter)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
                    Shipping Address
                  </div>
                  <div style={{ fontSize: "0.85rem", color: "var(--muted-color)" }}>
                    <div>{selectedOrder.address.fullName}</div>
                    <div>{selectedOrder.address.street}</div>
                    <div>{selectedOrder.address.city}, {selectedOrder.address.postalCode}</div>
                    <div>{selectedOrder.address.country}</div>
                  </div>
                </div>
              )}

              <div>
                <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--muted-lighter)", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>
                  Items ({selectedOrder.items?.length || 0})
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {selectedOrder.items?.map((item, idx) => (
                    <div key={idx} style={{
                      display: "flex", justifyContent: "space-between",
                      padding: "8px 10px", background: "var(--bg-color)",
                      borderRadius: 6, fontSize: "0.85rem",
                    }}>
                      <span style={{ color: "var(--text-secondary)" }}>
                        {item.productId?.name || `Product`} × {item.qty}
                      </span>
                      <span style={{ color: "var(--primary-color)", fontWeight: 600 }}>
                        ${(item.price * item.qty).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyOrders;
