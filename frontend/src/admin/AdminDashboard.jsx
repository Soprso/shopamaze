import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  DollarSign,
  Package,
  ShoppingCart,
  Users,
  ShoppingBag,
  LogOut,
  ChevronRight,
  Menu,
  X,
  Shield,
} from "lucide-react";
import "../styles/admin.css";

const SIDEBAR_ITEMS = [
  { path: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { path: "/admin/products", label: "Products", icon: Package },
  { path: "/admin/orders", label: "Orders", icon: ShoppingCart },
];

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path, exact) =>
    exact ? location.pathname === path : location.pathname.startsWith(path);

  const getToken = () => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
    return userInfo.token;
  };

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = getToken();
        const res = await fetch("/api/analytics", {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setStats(data);
      } catch (error) {
        console.error("Failed to fetch stats:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

  const statCards = stats
    ? [
        { label: "Total Revenue", value: `$${stats.totalRevenue?.toFixed(2) || "0.00"}`, icon: DollarSign, color: "#ff7a1a" },
        { label: "Total Orders", value: stats.totalOrders ?? 0, icon: ShoppingBag, color: "#4ade80" },
        { label: "Total Products", value: stats.totalProducts ?? 0, icon: Package, color: "#60a5fa" },
        { label: "Total Users", value: stats.totalUsers ?? 0, icon: Users, color: "#c084fc" },
      ]
    : [];

  return (
    <div className="admin-layout">
      {/* Mobile overlay */}
      {sidebarOpen && <div className="admin-overlay" onClick={() => setSidebarOpen(false)} />}

      {/* Sidebar */}
      <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="admin-sidebar-header">
          <Link to="/admin" className="admin-sidebar-brand">
            <Shield size={20} />
            <span>Admin Panel</span>
          </Link>
          <button className="admin-sidebar-close" onClick={() => setSidebarOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <nav className="admin-nav">
          {SIDEBAR_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`admin-nav-item ${isActive(item.path, item.exact) ? "active" : ""}`}
              onClick={() => setSidebarOpen(false)}
            >
              <item.icon size={18} />
              <span>{item.label}</span>
              <ChevronRight size={14} className="admin-nav-arrow" />
            </Link>
          ))}
        </nav>

        <div className="admin-sidebar-footer">
          <button className="admin-logout-btn" onClick={handleLogout}>
            <LogOut size={16} />
            Sign Out
          </button>
          <Link to="/" className="admin-back-link">
            Back to Store
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="admin-main">
        <header className="admin-header">
          <button className="admin-menu-toggle" onClick={() => setSidebarOpen(true)}>
            <Menu size={20} />
          </button>
          <h1>Dashboard</h1>
        </header>

        <div className="admin-content">
          {/* Stats Grid */}
          {loading ? (
            <div className="admin-stats-grid">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="skeleton" style={{ height: 120, borderRadius: 12 }} />
              ))}
            </div>
          ) : (
            <div className="admin-stats-grid">
              {statCards.map((card) => (
                <div key={card.label} className="admin-stat-card">
                  <div className="admin-stat-icon" style={{ background: `${card.color}18`, color: card.color }}>
                    <card.icon size={22} />
                  </div>
                  <div className="admin-stat-info">
                    <span className="admin-stat-label">{card.label}</span>
                    <span className="admin-stat-value">{card.value}</span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick Actions */}
          <div className="admin-section">
            <h2>Quick Actions</h2>
            <div className="admin-actions-grid">
              <Link to="/admin/products" className="admin-action-card">
                <Package size={24} />
                <div>
                  <strong>Manage Products</strong>
                  <span>Add, edit, or remove products</span>
                </div>
                <ChevronRight size={18} />
              </Link>
              <Link to="/admin/orders" className="admin-action-card">
                <ShoppingCart size={24} />
                <div>
                  <strong>Manage Orders</strong>
                  <span>View and update order status</span>
                </div>
                <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
