import React from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import { ShoppingCart, Eye } from "lucide-react";
import "../styles/productCard.css";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart({ ...product, qty: 1 }));
  };

  const stars = Math.round(product.ratings || 0);
  const isOutOfStock = product.stock === 0;
  const isNew = product.createdAt && Date.now() - new Date(product.createdAt).getTime() < 7 * 24 * 60 * 60 * 1000;

  return (
    <div className={`product-card ${isOutOfStock ? "out-of-stock" : ""}`}>
      {/* Badge */}
      {isNew && !isOutOfStock && <span className="product-badge new">New</span>}
      {isOutOfStock && <span className="product-badge out-of-stock">Out of Stock</span>}

      {/* Image */}
      <Link to={`/product/${product._id}`} className="product-image-wrapper">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
        {!isOutOfStock && (
          <div className="product-image-overlay">
            <button className="quick-action-btn" onClick={handleAdd} aria-label="Quick add to cart">
              <ShoppingCart size={18} />
            </button>
            <Link
              to={`/product/${product._id}`}
              className="quick-action-btn"
              aria-label="View details"
              onClick={(e) => e.stopPropagation()}
            >
              <Eye size={18} />
            </Link>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="product-info">
        {product.category && <span className="product-category">{product.category}</span>}

        <Link to={`/product/${product._id}`} style={{ textDecoration: "none" }}>
          <h3 className="product-name">{product.name}</h3>
        </Link>

        {/* Rating */}
        <div className="product-rating">
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className={i < stars ? "star filled" : "star"}>
              ★
            </span>
          ))}
          <span className="reviews">({product.numReviews ?? 0})</span>
        </div>

        {/* Price & Actions */}
        <div className="product-price-row">
          <div>
            <span className="product-price">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="product-original-price">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
        </div>

        <div className="product-actions">
          <button
            className="add-to-cart-btn"
            onClick={handleAdd}
            disabled={isOutOfStock}
          >
            <ShoppingCart size={16} />
            {isOutOfStock ? "Unavailable" : "Add to Cart"}
          </button>
          <Link to={`/product/${product._id}`} className="view-details-btn">
            <Eye size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
