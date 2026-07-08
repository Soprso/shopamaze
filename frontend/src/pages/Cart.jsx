import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { addToCart, removeFromCart, clearCart } from "../redux/cartSlice";
import {
  ShoppingBag,
  Trash2,
  Minus,
  Plus,
  ArrowLeft,
  ChevronRight,
  Shield,
  Truck,
  MapPin,
  User,
  Home,
  Building2,
  Globe,
  Loader,
  CheckCircle,
  Package,
} from "lucide-react";
import AuthContext from "../context/AuthContext";
import "../styles/cart.css";

const Cart = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const cartItems = useSelector((state) => state.cart.cartItems);

  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [placing, setPlacing] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [orderId, setOrderId] = useState(null);
  const [address, setAddress] = useState({
    fullName: user?.name || "",
    street: "",
    city: "",
    postalCode: "",
    country: "",
  });
  const [formError, setFormError] = useState("");

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * (item.qty || 1), 0);
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const total = subtotal + shipping;
  const itemCount = cartItems.reduce((sum, item) => sum + (item.qty || 1), 0);

  const getToken = () => {
    const info = JSON.parse(localStorage.getItem("userInfo") || "{}");
    return info.token;
  };

  const handleQtyChange = (item, delta) => {
    const newQty = (item.qty || 1) + delta;
    if (newQty < 1 || newQty > (item.stock || 99)) return;
    dispatch(addToCart({ ...item, qty: newQty }));
  };

  // Need to import addToCart for quantity updates
  const handleRemove = (id) => dispatch(removeFromCart(id));

  const handleAddressChange = (field, value) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    if (!address.fullName.trim()) return "Full name is required";
    if (!address.street.trim()) return "Street address is required";
    if (!address.city.trim()) return "City is required";
    if (!address.postalCode.trim()) return "Postal code is required";
    if (!address.country.trim()) return "Country is required";
    return "";
  };

  const handlePlaceOrder = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    const error = validateForm();
    if (error) {
      setFormError(error);
      return;
    }

    setPlacing(true);
    setFormError("");

    try {
      const token = getToken();
      const orderItems = cartItems.map((item) => ({
        productId: item._id,
        qty: item.qty || 1,
        price: item.price,
      }));

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: orderItems,
          totalAmount: total,
          address,
          paymentId: `pay_manual_${Date.now()}`,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setOrderId(data.order?._id || data._id);
        setOrderSuccess(true);
        dispatch(clearCart());
      } else {
        setFormError(data.message || "Failed to place order");
      }
    } catch (err) {
      setFormError("Something went wrong. Please try again.");
    } finally {
      setPlacing(false);
    }
  };

  // Success state
  if (orderSuccess) {
    return (
      <div className="cart-page">
        <div className="cart-success animate-in">
          <div className="cart-success-icon">
            <CheckCircle size={48} />
          </div>
          <h2>Order Placed Successfully!</h2>
          <p>Thank you for your purchase. Your order has been confirmed.</p>
          <div className="cart-success-id">
            Order ID: <strong>#{orderId?.slice(-10).toUpperCase() || "N/A"}</strong>
          </div>
          <p className="cart-success-note">
            A confirmation email has been sent to your registered email address.
          </p>
          <div className="cart-success-actions">
            <Link to="/profile" className="btn">
              <Package size={16} />
              View My Orders
            </Link>
            <Link to="/shop" className="btn btn-outline">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <div className="container">
          <h1>
            <ShoppingBag size={24} />
            Shopping Cart
          </h1>
          <p className="cart-header-count">
            {itemCount} {itemCount === 1 ? "item" : "items"}
          </p>
        </div>
      </div>

      <div className="container cart-layout">
        {/* Main - Cart Items */}
        <div className="cart-main">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty-icon">
                <ShoppingBag size={40} />
              </div>
              <h3>Your cart is empty</h3>
              <p>Looks like you haven't added anything yet</p>
              <Link to="/shop" className="btn btn-lg">
                Start Shopping
              </Link>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cartItems.map((item) => (
                  <div key={item._id} className="cart-item animate-in-up">
                    <Link to={`/product/${item._id}`} className="cart-item-image">
                      <img src={item.imageUrl} alt={item.name} />
                    </Link>
                    <div className="cart-item-info">
                      <Link to={`/product/${item._id}`} className="cart-item-name">
                        {item.name}
                      </Link>
                      {item.category && (
                        <span className="cart-item-category">{item.category}</span>
                      )}
                      <div className="cart-item-price">${(item.price * (item.qty || 1)).toFixed(2)}</div>
                    </div>
                    <div className="cart-item-qty">
                      <button
                        className="qty-btn"
                        onClick={() => handleQtyChange(item, -1)}
                        disabled={(item.qty || 1) <= 1}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="qty-value">{item.qty || 1}</span>
                      <button
                        className="qty-btn"
                        onClick={() => handleQtyChange(item, 1)}
                        disabled={(item.qty || 1) >= (item.stock || 99)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                    <div className="cart-item-total">
                      ${(item.price * (item.qty || 1)).toFixed(2)}
                    </div>
                    <button
                      className="cart-item-remove"
                      onClick={() => handleRemove(item._id)}
                      title="Remove item"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Clear cart */}
              <button className="cart-clear-btn" onClick={() => dispatch(clearCart())}>
                <Trash2 size={14} />
                Clear Cart
              </button>
            </>
          )}
        </div>

        {/* Sidebar - Order Summary */}
        {cartItems.length > 0 && (
          <aside className="cart-sidebar">
            <div className="cart-summary-card">
              <h3>Order Summary</h3>

              <div className="summary-rows">
                <div className="summary-row">
                  <span>Subtotal ({itemCount} items)</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "free" : ""}>
                    {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <div className="summary-note">
                    <Truck size={12} />
                    Free shipping on orders over $50
                  </div>
                )}
                <div className="summary-divider" />
                <div className="summary-row total">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              {!checkoutOpen ? (
                <button className="checkout-btn" onClick={() => {
                  if (!user) { navigate("/login"); return; }
                  setCheckoutOpen(true);
                }}>
                  Proceed to Checkout
                  <ChevronRight size={16} />
                </button>
              ) : (
                <div className="checkout-form">
                  <h4>Shipping Address</h4>

                  {formError && <div className="form-error">{formError}</div>}

                  <div className="checkout-field">
                    <label>
                      <User size={14} />
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={address.fullName}
                      onChange={(e) => handleAddressChange("fullName", e.target.value)}
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="checkout-field">
                    <label>
                      <Home size={14} />
                      Street Address
                    </label>
                    <input
                      type="text"
                      value={address.street}
                      onChange={(e) => handleAddressChange("street", e.target.value)}
                      placeholder="123 Main Street"
                    />
                  </div>

                  <div className="checkout-row">
                    <div className="checkout-field">
                      <label>
                        <Building2 size={14} />
                        City
                      </label>
                      <input
                        type="text"
                        value={address.city}
                        onChange={(e) => handleAddressChange("city", e.target.value)}
                        placeholder="New York"
                      />
                    </div>
                    <div className="checkout-field">
                      <label>
                        <MapPin size={14} />
                        Postal Code
                      </label>
                      <input
                        type="text"
                        value={address.postalCode}
                        onChange={(e) => handleAddressChange("postalCode", e.target.value)}
                        placeholder="10001"
                      />
                    </div>
                  </div>

                  <div className="checkout-field">
                    <label>
                      <Globe size={14} />
                      Country
                    </label>
                    <input
                      type="text"
                      value={address.country}
                      onChange={(e) => handleAddressChange("country", e.target.value)}
                      placeholder="United States"
                    />
                  </div>

                  <button
                    className="place-order-btn"
                    onClick={handlePlaceOrder}
                    disabled={placing}
                  >
                    {placing ? (
                      <>
                        <Loader size={16} className="spin" />
                        Placing Order...
                      </>
                    ) : (
                      <>
                        <Shield size={16} />
                        Place Order — ${total.toFixed(2)}
                      </>
                    )}
                  </button>

                  <button
                    className="checkout-back"
                    onClick={() => setCheckoutOpen(false)}
                  >
                    <ArrowLeft size={14} />
                    Back to cart
                  </button>
                </div>
              )}

              <div className="summary-security">
                <Shield size={14} />
                <span>Secure checkout · SSL encrypted</span>
              </div>
            </div>
          </aside>
        )}
      </div>
    </div>
  );
};

export default Cart;
