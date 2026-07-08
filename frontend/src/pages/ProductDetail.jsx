import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { ShoppingCart, ChevronLeft, Star, Package, Truck, Shield, Clock, Check, Minus, Plus } from "lucide-react";
import "../styles/product.css";

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        if (!res.ok) throw new Error("Failed to load product");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="pd-loading container">
        <div className="pd-skeleton">
          <div className="skeleton" style={{ aspectRatio: "1", borderRadius: 16 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div className="skeleton" style={{ height: 32, width: "60%" }} />
            <div className="skeleton" style={{ height: 24, width: "30%" }} />
            <div className="skeleton" style={{ height: 80, width: "100%" }} />
            <div className="skeleton" style={{ height: 48, width: "40%" }} />
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="pd-loading container">
        <div className="pd-error">
          <p>Error loading product</p>
          <p className="pd-error-detail">{error}</p>
          <button className="btn" onClick={() => navigate(-1)}>Go Back</button>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pd-loading container">
        <div className="pd-error">
          <p>Product not found</p>
          <button className="btn" onClick={() => navigate("/")}>Back to Home</button>
        </div>
      </div>
    );
  }

  const stars = Math.round(product.ratings || 0);
  const isOutOfStock = product.stock === 0;

  const handleAddToCart = () => {
    const item = { ...product, qty };
    dispatch(addToCart(item));
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const maxQty = Math.min(product.stock || 1, 99);

  return (
    <div className="pd-page container">
      {/* Breadcrumb */}
      <div className="pd-breadcrumb">
        <button className="pd-back" onClick={() => navigate(-1)}>
          <ChevronLeft size={16} />
          Back
        </button>
        {product.category && (
          <>
            <span className="pd-breadcrumb-sep">/</span>
            <Link to={`/category/${product.category}`} className="pd-breadcrumb-link">
              {product.category}
            </Link>
          </>
        )}
      </div>

      <div className="pd-layout">
        {/* Image Gallery */}
        <div className="pd-gallery">
          <div className="pd-main-image">
            {isOutOfStock && <div className="pd-stock-badge">Out of Stock</div>}
            <img src={product.imageUrl} alt={product.name} />
          </div>
        </div>

        {/* Product Info */}
        <div className="pd-info">
          {product.category && <span className="pd-category">{product.category}</span>}

          <h1 className="pd-title">{product.name}</h1>

          {/* Rating */}
          <div className="pd-rating-row">
            <div className="pd-stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <span key={i} className={`pd-star ${i < stars ? "filled" : ""}`}>★</span>
              ))}
            </div>
            <span className="pd-review-count">{product.numReviews ?? 0} reviews</span>
          </div>

          {/* Price */}
          <div className="pd-price-section">
            <span className="pd-price">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="pd-original-price">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          {/* Description */}
          <p className="pd-description">
            {product.description || "No description available."}
          </p>

          {/* Details */}
          <div className="pd-details">
            <div className="pd-detail-item">
              <Package size={16} />
              <span><strong>Stock:</strong>{" "}
                <span style={{ color: isOutOfStock ? "#ff6b6b" : "#4ade80", fontWeight: 600 }}>
                  {isOutOfStock ? "Out of Stock" : `${product.stock} units available`}
                </span>
              </span>
            </div>
            <div className="pd-detail-item">
              <Star size={16} />
              <span><strong>Rating:</strong> {product.ratings ?? 0} / 5</span>
            </div>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="pd-cart-section">
            {!isOutOfStock && (
              <div className="pd-qty">
                <label className="pd-qty-label">Quantity</label>
                <div className="pd-qty-controls">
                  <button
                    className="pd-qty-btn"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    disabled={qty <= 1}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="pd-qty-value">{qty}</span>
                  <button
                    className="pd-qty-btn"
                    onClick={() => setQty((q) => Math.min(maxQty, q + 1))}
                    disabled={qty >= maxQty}
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            )}

            <button
              className={`pd-add-btn ${added ? "added" : ""}`}
              onClick={handleAddToCart}
              disabled={isOutOfStock}
            >
              {added ? (
                <>
                  <Check size={18} />
                  Added to Cart
                </>
              ) : isOutOfStock ? (
                "Out of Stock"
              ) : (
                <>
                  <ShoppingCart size={18} />
                  Add to Cart — ${(product.price * qty).toFixed(2)}
                </>
              )}
            </button>
          </div>

          {/* Trust Badges */}
          <div className="pd-trust">
            <div className="pd-trust-item">
              <Truck size={16} />
              <span>Free shipping on orders over $50</span>
            </div>
            <div className="pd-trust-item">
              <Shield size={16} />
              <span>Secure checkout</span>
            </div>
            <div className="pd-trust-item">
              <Clock size={16} />
              <span>30-day return policy</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
