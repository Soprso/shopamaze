import React, { useContext, useState, useRef, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ShoppingBag, User, LogOut, Package, Menu, X, Shield, Store, Grid3X3 } from "lucide-react";
import "../styles/navbar.css";
import AuthContext from "../context/AuthContext";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const cartCount = cartItems.reduce((sum, item) => sum + (item.qty || 1), 0);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : "?";

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Brand */}
        <div className="navbar-brand">
          <Link to="/">
            <img src="/logo.png" alt="ShopAmaze Logo" className="navbar-logo" />
            <span className="navbar-brand-text">ShopAmaze</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <ul className="navbar-links desktop-nav">
          <li>
            <Link to="/" className={`nav-link ${isActive("/") ? "active" : ""}`}>
              <Store size={18} />
              Home
            </Link>
          </li>
          <li>
            <Link to="/shop" className={`nav-link ${isActive("/shop") ? "active" : ""}`}>
              <Grid3X3 size={18} />
              Shop
            </Link>
          </li>
          <li>
            <Link to="/cart" className="cart-link" aria-label="Shopping Cart">
              <ShoppingBag size={20} />
              {cartCount > 0 && <span className="cart-badge">{cartCount > 99 ? "99+" : cartCount}</span>}
            </Link>
          </li>
          <li>
            {user ? (
              <div className="user-menu" ref={dropdownRef}>
                <button
                  className="user-menu-btn"
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  aria-label="User menu"
                >
                  <span className="avatar">{userInitial}</span>
                  <span>{user.name?.split(" ")[0] || "User"}</span>
                </button>
                {dropdownOpen && (
                  <div className="user-dropdown">
                    <div className="user-dropdown-header">
                      <div className="user-name">{user.name}</div>
                      <div className="user-email">{user.email}</div>
                    </div>
                    {user.role === "admin" && (
                      <button className="dropdown-item" onClick={() => { navigate("/admin"); setDropdownOpen(false); }}>
                        <Shield size={16} />
                        Admin Dashboard
                      </button>
                    )}
                    <button className="dropdown-item" onClick={() => { navigate("/profile"); setDropdownOpen(false); }}>
                      <Package size={16} />
                      My Orders
                    </button>
                    <button className="dropdown-item danger" onClick={handleLogout}>
                      <LogOut size={16} />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="login-btn">
                <User size={16} />
                Sign In
              </Link>
            )}
          </li>
        </ul>

        {/* Mobile Toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`mobile-menu ${mobileOpen ? "open" : ""}`}>
        <Link to="/" className="mobile-link">
          <Store size={20} />
          Home
        </Link>
        <Link to="/shop" className="mobile-link">
          <Grid3X3 size={20} />
          Shop
        </Link>
        <Link to="/cart" className="mobile-link">
          <ShoppingBag size={20} />
          Cart
          {cartCount > 0 && <span className="cart-badge" style={{ position: "static", marginLeft: "auto" }}>{cartCount}</span>}
        </Link>
        <div className="mobile-divider" />
        {user ? (
          <>
            <div style={{ padding: "8px 16px", color: "var(--text-secondary)", fontWeight: 600 }}>
              {user.name}
            </div>
            {user.role === "admin" && (
              <Link to="/admin" className="mobile-link">
                <Shield size={20} />
                Admin Dashboard
              </Link>
            )}
            <Link to="/profile" className="mobile-link">
              <Package size={20} />
              My Orders
            </Link>
            <button className="mobile-link" onClick={handleLogout} style={{ color: "#ff6b6b", border: "none", background: "none", cursor: "pointer", width: "100%", textAlign: "left" }}>
              <LogOut size={20} />
              Sign Out
            </button>
          </>
        ) : (
          <Link to="/login" className="mobile-link" style={{ color: "var(--primary-color)", fontWeight: 600 }}>
            <User size={20} />
            Sign In
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
