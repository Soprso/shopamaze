import React, { useState, useEffect } from "react";
import { ShoppingCart, ChevronLeft, ChevronRight, Search, X, Loader, Eye, Check } from "lucide-react";
import "../styles/admin.css";

const STATUS_OPTIONS = ["pending", "processing", "shipped", "delivered", "cancelled"];

const STATUS_COLORS = {
  pending: "#fbbf24",
  processing: "#60a5fa",
  shipped: "#c084fc",
  delivered: "#4ade80",
  cancelled: "#ff6b6b",
};

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [page, setPage] = useState(1);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [modalStatus, setModalStatus] = useState("");
  const [pendingStatus, setPendingStatus] = useState({});
  const [updating, setUpdating] = useState(null);
  const itemsPerPage = 15;

  // Sync modalStatus when selectedOrder changes
  useEffect(() => {
    if (selectedOrder) {
      setModalStatus(selectedOrder.status);
    }
  }, [selectedOrder]);

  const getToken = () => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
    return userInfo.token;
  };

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const token = getToken();
      const res = await fetch("/api/orders", {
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

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (orderId, newStatus) => {
    try {
      const token = getToken();
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        fetchOrders();
        if (selectedOrder?._id === orderId) {
          setSelectedOrder({ ...selectedOrder, status: newStatus });
        }
      }
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  };

  const clearSearch = () => {
    setSearchInput("");
    setSearch("");
    setPage(1);
  };

  // Filter orders based on search (by order ID or user name)
  const filteredOrders = orders.filter((order) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      order._id.toLowerCase().includes(q) ||
      order.user?.name?.toLowerCase().includes(q)
    );
  });

  // Paginate
  const totalPages = Math.ceil(filteredOrders.length / itemsPerPage);
  const paginatedOrders = filteredOrders.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <h1>
          <ShoppingCart size={22} />
          Orders
        </h1>
        <span className="admin-order-count">{filteredOrders.length} orders</span>
      </header>

      {/* Search */}
      <form className="admin-search-bar" onSubmit={handleSearch}>
        <Search size={16} className="admin-search-icon" />
        <input
          type="text"
          placeholder="Search by order ID or customer name..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className="admin-search-input"
        />
        {searchInput && (
          <button type="button" className="admin-search-clear" onClick={clearSearch}>
            <X size={14} />
          </button>
        )}
        <button type="submit" className="admin-btn admin-btn-secondary">Search</button>
      </form>

      {/* Orders Table */}
      {loading ? (
        <div className="admin-loading">
          <Loader size={24} className="spin" />
          Loading orders...
        </div>
      ) : paginatedOrders.length === 0 ? (
        <div className="admin-empty">
          <ShoppingCart size={40} />
          <h3>No orders found</h3>
          <p>Orders will appear here once customers start shopping</p>
        </div>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Items</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedOrders.map((order) => (
                <tr key={order._id}>
                  <td className="admin-order-id">#{order._id.slice(-8).toUpperCase()}</td>
                  <td>{order.user?.name || "Unknown"}</td>
                  <td>{order.items?.length || 0}</td>
                  <td className="admin-price">${order.totalAmount?.toFixed(2) || "0.00"}</td>
                  <td>
                    <span
                      className="admin-status-badge"
                      style={{
                        background: `${STATUS_COLORS[order.status] || "#666"}18`,
                        color: STATUS_COLORS[order.status] || "#666",
                        border: `1px solid ${STATUS_COLORS[order.status] || "#666"}30`,
                      }}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="admin-date">
                    {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : "—"}
                  </td>
                  <td>
                    <div className="admin-actions">
                      <select
                        value={pendingStatus[order._id] ?? order.status}
                        onChange={(e) => setPendingStatus((prev) => ({ ...prev, [order._id]: e.target.value }))}
                        className="admin-status-select"
                        style={{
                          borderColor: `${
                            pendingStatus[order._id] && pendingStatus[order._id] !== order.status
                              ? STATUS_COLORS[pendingStatus[order._id]] || "#666"
                              : `${STATUS_COLORS[order.status] || "#666"}50`
                          }50`,
                          color: pendingStatus[order._id] && pendingStatus[order._id] !== order.status
                            ? STATUS_COLORS[pendingStatus[order._id]] || "#666"
                            : STATUS_COLORS[order.status] || "#666",
                        }}
                      >
                        {STATUS_OPTIONS.map((s) => (
                          <option key={s} value={s}>
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                          </option>
                        ))}
                      </select>

                      {pendingStatus[order._id] && pendingStatus[order._id] !== order.status && (
                        <button
                          className="admin-btn-status-update"
                          onClick={async () => {
                            setUpdating(order._id);
                            await updateStatus(order._id, pendingStatus[order._id]);
                            setPendingStatus((prev) => {
                              const next = { ...prev };
                              delete next[order._id];
                              return next;
                            });
                            setUpdating(null);
                          }}
                          disabled={updating === order._id}
                          title="Update status"
                        >
                          {updating === order._id ? (
                            <Loader size={12} className="spin" />
                          ) : (
                            <Check size={14} />
                          )}
                          Update
                        </button>
                      )}

                      <button
                        className="admin-icon-btn view"
                        onClick={() => {
                          setSelectedOrder(order);
                          // Clear any pending status change for this order when opening modal
                          setPendingStatus((prev) => {
                            const next = { ...prev };
                            delete next[order._id];
                            return next;
                          });
                        }}
                        title="View details"
                      >
                        <Eye size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="admin-pagination">
          <button
            className="admin-page-btn"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            <ChevronLeft size={16} />
            Previous
          </button>
          <span className="admin-page-info">
            Page {page} of {totalPages}
          </span>
          <button
            className="admin-page-btn"
            disabled={page >= totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="admin-modal-overlay" onClick={() => setSelectedOrder(null)}>
          <div className="admin-modal admin-modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2>Order #{selectedOrder._id.slice(-8).toUpperCase()}</h2>
              <button className="admin-modal-close" onClick={() => setSelectedOrder(null)}>
                <X size={18} />
              </button>
            </div>

            <div className="admin-detail-grid">
              <div className="admin-detail-section">
                <h3>Customer</h3>
                <p><strong>Name:</strong> {selectedOrder.user?.name || "N/A"}</p>
                <p><strong>Email:</strong> {selectedOrder.user?.email || "N/A"}</p>
              </div>

              <div className="admin-detail-section">
                <h3>Order Info</h3>
                <p><strong>Status:</strong>{" "}
                  <span
                    className="admin-status-badge"
                    style={{
                      background: `${STATUS_COLORS[selectedOrder.status] || "#666"}18`,
                      color: STATUS_COLORS[selectedOrder.status] || "#666",
                    }}
                  >
                    {selectedOrder.status}
                  </span>
                </p>
                <p><strong>Total:</strong> ${selectedOrder.totalAmount?.toFixed(2)}</p>
                <p><strong>Date:</strong> {selectedOrder.createdAt ? new Date(selectedOrder.createdAt).toLocaleString() : "—"}</p>
                <p><strong>Payment ID:</strong> {selectedOrder.paymentId || "—"}</p>
              </div>

              <div className="admin-detail-section">
                <h3>Shipping Address</h3>
                {selectedOrder.address ? (
                  <>
                    <p>{selectedOrder.address.fullName}</p>
                    <p>{selectedOrder.address.street}</p>
                    <p>{selectedOrder.address.city}, {selectedOrder.address.postalCode}</p>
                    <p>{selectedOrder.address.country}</p>
                  </>
                ) : (
                  <p>No address provided</p>
                )}
              </div>
            </div>

            <div className="admin-detail-section" style={{ marginTop: 20 }}>
              <h3>Items ({selectedOrder.items?.length || 0})</h3>
              <table className="admin-table admin-table-compact">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Qty</th>
                    <th>Price</th>
                    <th>Subtotal</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedOrder.items?.map((item, idx) => (
                    <tr key={idx}>
                      <td>{item.productId?.name || `Product #${item.productId?._id?.slice(-6) || "?"}`}</td>
                      <td>{item.qty}</td>
                      <td>${item.price?.toFixed(2)}</td>
                      <td>${(item.price * item.qty).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="admin-modal-footer">
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <label style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text-secondary)", whiteSpace: "nowrap" }}>
                  Status:
                </label>
                <select
                  value={modalStatus}
                  onChange={(e) => setModalStatus(e.target.value)}
                  className="admin-status-select"
                  style={{
                    borderColor: `${STATUS_COLORS[modalStatus] || "#666"}50`,
                    color: STATUS_COLORS[modalStatus] || "#666",
                  }}
                >
                  {STATUS_OPTIONS.map((s) => (
                    <option key={s} value={s}>
                      {s.charAt(0).toUpperCase() + s.slice(1)}
                    </option>
                  ))}
                </select>

                {modalStatus !== selectedOrder.status && (
                  <button
                    className="admin-btn-status-update"
                    onClick={async () => {
                      setUpdating(selectedOrder._id);
                      await updateStatus(selectedOrder._id, modalStatus);
                      setUpdating(null);
                    }}
                    disabled={updating === selectedOrder._id}
                  >
                    {updating === selectedOrder._id ? (
                      <Loader size={12} className="spin" />
                    ) : (
                      <Check size={14} />
                    )}
                    Save
                  </button>
                )}
              </div>
              <button className="admin-btn admin-btn-secondary" onClick={() => setSelectedOrder(null)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
