import React, { useEffect, useState, useRef, useCallback } from "react";
import { ShoppingBag, ChevronLeft, ChevronRight, Star, Truck, Shield, Clock, ArrowRight, Zap, Timer } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { Link } from "react-router-dom";
import "../styles/home.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [current, setCurrent] = useState(0);
  const pointer = useRef({ down: false, startX: 0, lastX: 0 });
  const autoPlayRef = useRef(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        setProducts(data.products ? data.products.slice(0, 8) : Array.isArray(data) ? data.slice(0, 8) : []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const featuredProducts = products.slice(0, 4);
  const heroProducts = products.slice(0, 3);

  // Auto-play
  useEffect(() => {
    if (heroProducts.length <= 1) return;
    autoPlayRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % heroProducts.length);
    }, 5000);
    return () => clearInterval(autoPlayRef.current);
  }, [heroProducts.length]);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + heroProducts.length) % heroProducts.length);
    clearInterval(autoPlayRef.current);
  }, [heroProducts.length]);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % heroProducts.length);
    clearInterval(autoPlayRef.current);
  }, [heroProducts.length]);

  const onPointerDown = (e) => {
    pointer.current.down = true;
    pointer.current.startX = e.clientX ?? (e.touches && e.touches[0].clientX) ?? 0;
    pointer.current.lastX = pointer.current.startX;
  };

  const onPointerMove = (e) => {
    if (!pointer.current.down) return;
    pointer.current.lastX = e.clientX ?? (e.touches && e.touches[0].clientX) ?? 0;
  };

  const onPointerUp = () => {
    if (!pointer.current.down) return;
    const delta = pointer.current.lastX - pointer.current.startX;
    if (delta > 50) prev();
    else if (delta < -50) next();
    pointer.current.down = false;
  };

  return (
    <div className="home-container">
      {/* ===== PROMO BANNER ===== */}
      <div className="promo-banner">
        <div className="promo-banner-bg">
          <span className="promo-sparkle s1">✦</span>
          <span className="promo-sparkle s2">✦</span>
          <span className="promo-sparkle s3">✦</span>
          <span className="promo-sparkle s4">✦</span>
          <span className="promo-sparkle s5">✦</span>
          <span className="promo-sparkle s6">✦</span>
        </div>
        <div className="container promo-banner-inner">
          <div className="promo-badge">
            <Zap size={14} />
            <span>FLASH SALE</span>
          </div>
          <div className="promo-text">
            <span className="promo-fire">🔥</span>
            <span className="promo-highlight">BIG DAY SALE</span>
            <span className="promo-fire">🔥</span>
            <span className="promo-divider" />
            <span className="promo-discount">UP TO <strong>20% OFF</strong></span>
            <span className="promo-divider" />
            <div className="promo-countdown">
              <Timer size={13} />
              <span>Ends Sunday</span>
            </div>
          </div>
          <Link to="/shop" className="promo-cta">
            Shop Now
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* ===== HERO SECTION ===== */}
      <section className="hero-section">
        <div className="hero-bg-glow" />

        {heroProducts.length > 0 ? (
          <div
            className="hero-carousel"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onTouchStart={onPointerDown}
            onTouchMove={onPointerMove}
            onTouchEnd={onPointerUp}
          >
            <div
              className="hero-track"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {heroProducts.map((p, idx) => (
                <div className="hero-slide" key={p._id}>
                  <div className="hero-slide-bg">
                    <img src={p.imageUrl} alt={p.name} />
                    <div className="hero-slide-overlay" />
                  </div>
                  <div className="hero-content container">
                    <div className="hero-text animate-in" style={{ animationDelay: "0.1s" }}>
                      <span className="hero-badge">Featured Product</span>
                      <h1>{p.name}</h1>
                      <p className="hero-description">
                        {p.description?.slice(0, 120) || "Discover premium products curated just for you."}
                      </p>
                      <div className="hero-price">${p.price.toFixed(2)}</div>
                      <div className="hero-actions">
                        <Link to={`/product/${p._id}`} className="hero-cta">
                          <ShoppingBag size={18} />
                          Shop Now
                        </Link>
                        <Link to={`/product/${p._id}`} className="hero-link">
                          Learn More
                          <ArrowRight size={16} />
                        </Link>
                      </div>
                    </div>
                    <div className="hero-image-display animate-in" style={{ animationDelay: "0.3s" }}>
                      <div className="hero-image-card">
                        <img src={p.imageUrl} alt={p.name} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Controls */}
            {heroProducts.length > 1 && (
              <>
                <button className="hero-nav hero-prev" onClick={prev} aria-label="Previous">
                  <ChevronLeft size={20} />
                </button>
                <button className="hero-nav hero-next" onClick={next} aria-label="Next">
                  <ChevronRight size={20} />
                </button>
                <div className="hero-dots">
                  {heroProducts.map((_, i) => (
                    <button
                      key={i}
                      className={`hero-dot ${i === current ? "active" : ""}`}
                      onClick={() => { setCurrent(i); clearInterval(autoPlayRef.current); }}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        ) : (
          <div className="hero-fallback container">
            <h1>Welcome to ShopAmaze</h1>
            <p>Discover the best products at reasonable prices</p>
            <Link to="/shop" className="hero-cta" style={{ marginTop: 24 }}>
              <ShoppingBag size={18} />
              Start Shopping
            </Link>
          </div>
        )}
      </section>

      {/* ===== FEATURES BAR ===== */}
      <section className="features-bar">
        <div className="container features-bar-inner">
          <div className="feature-item">
            <Truck size={20} />
            <div>
              <strong>Free Shipping</strong>
              <span>On orders over $50</span>
            </div>
          </div>
          <div className="feature-divider" />
          <div className="feature-item">
            <Shield size={20} />
            <div>
              <strong>Secure Checkout</strong>
              <span>256-bit encrypted</span>
            </div>
          </div>
          <div className="feature-divider" />
          <div className="feature-item">
            <Clock size={20} />
            <div>
              <strong>Fast Delivery</strong>
              <span>2-5 business days</span>
            </div>
          </div>
          <div className="feature-divider" />
          <div className="feature-item">
            <Star size={20} />
            <div>
              <strong>Top Rated</strong>
              <span>4.8 avg. review score</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="featured-section container">
        <div className="section-header">
          <div className="section-accent">
            <span>Featured Products</span>
          </div>
          <h2>Trending Now</h2>
          <p>Hand-picked products our customers are loving this week</p>
        </div>

        {loading ? (
          <div className="product-grid-skeleton">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="skeleton" style={{ paddingTop: "100%", borderRadius: 12, background: "linear-gradient(90deg, #1b1b1b 25%, #222 50%, #1b1b1b 75%)", backgroundSize: "200% 100%", animation: "shimmer 1.5s ease-in-out infinite" }} />
            ))}
          </div>
        ) : featuredProducts.length > 0 ? (
          <div className="product-grid">
            {featuredProducts.map((product, idx) => (
              <div key={product._id} className={`animate-in-up delay-${(idx % 4) + 1}`}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        ) : (
          <div className="loading-state">No products available yet.</div>
        )}

        {featuredProducts.length > 0 && (
          <div className="featured-cta">
            <Link to="/shop" className="btn btn-lg">
              View All Products
              <ArrowRight size={18} />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
