import React, { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight, ArrowUpDown } from "lucide-react";
import ProductCard from "../components/ProductCard";
import "../styles/shop.css";

const SORT_OPTIONS = [
  { value: "newest", label: "Newest", sortBy: "createdAt", sortOrder: "desc" },
  { value: "price-asc", label: "Price: Low to High", sortBy: "price", sortOrder: "asc" },
  { value: "price-desc", label: "Price: High to Low", sortBy: "price", sortOrder: "desc" },
  { value: "rating", label: "Best Rated", sortBy: "ratings", sortOrder: "desc" },
  { value: "name-asc", label: "Name: A to Z", sortBy: "name", sortOrder: "asc" },
  { value: "name-desc", label: "Name: Z to A", sortBy: "name", sortOrder: "desc" },
];

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // State from URL params
  const searchQuery = searchParams.get("search") || "";
  const activeCategory = searchParams.get("category") || "";
  const activeSort = searchParams.get("sort") || "newest";
  const currentPage = parseInt(searchParams.get("page"), 10) || 1;

  // UI State
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState(searchQuery);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fetch products
  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const sortOption = SORT_OPTIONS.find((o) => o.value === activeSort) || SORT_OPTIONS[0];
      const params = new URLSearchParams({
        page: currentPage.toString(),
        limit: "20",
        search: searchQuery,
        category: activeCategory,
        sortBy: sortOption.sortBy,
        sortOrder: sortOption.sortOrder,
      });

      const res = await fetch(`/api/products?${params.toString()}`);
      const data = await res.json();
      setProducts(data.products || []);
      setCategories(data.categories || []);
      setPagination(data.pagination || null);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, activeCategory, activeSort, currentPage]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  // Update URL params
  const updateParams = (updates) => {
    const newParams = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) {
        newParams.set(key, value);
      } else {
        newParams.delete(key);
      }
    });
    // Reset to page 1 when filters change
    if (!updates.page) {
      newParams.delete("page");
    }
    setSearchParams(newParams);
  };

  // Search handlers
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    updateParams({ search: searchInput, page: "" });
  };

  const handleClearSearch = () => {
    setSearchInput("");
    updateParams({ search: "", page: "" });
  };

  // Category filter
  const handleCategoryClick = (cat) => {
    updateParams({ category: activeCategory === cat ? "" : cat, page: "" });
  };

  // Sort
  const handleSortChange = (e) => {
    updateParams({ sort: e.target.value, page: "" });
  };

  // Pagination
  const handlePageChange = (page) => {
    updateParams({ page: page.toString() });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const activeFilterCount = [searchQuery, activeCategory].filter(Boolean).length;

  return (
    <div className="shop-page">
      {/* Page Header */}
      <div className="shop-header">
        <div className="container">
          <h1>
            {activeCategory ? (
              <>
                <span className="shop-header-label">Category / </span>
                {activeCategory}
              </>
            ) : searchQuery ? (
              <>
                <span className="shop-header-label">Search / </span>
                "{searchQuery}"
              </>
            ) : (
              "All Products"
            )}
          </h1>
          {pagination && (
            <p className="shop-header-count">
              Showing {products.length} of {pagination.total} products
            </p>
          )}
        </div>
      </div>

      <div className="shop-layout container">
        {/* Mobile Filter Toggle */}
        <div className="shop-mobile-bar">
          <button className="shop-filter-toggle" onClick={() => setSidebarOpen(true)}>
            <SlidersHorizontal size={16} />
            Filters
            {activeFilterCount > 0 && <span className="filter-badge">{activeFilterCount}</span>}
          </button>

          <div className="shop-mobile-sort">
            <ArrowUpDown size={14} />
            <select
              value={activeSort}
              onChange={handleSortChange}
              className="shop-sort-select mobile"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Sidebar Overlay */}
        {sidebarOpen && <div className="shop-overlay" onClick={() => setSidebarOpen(false)} />}

        {/* Left Sidebar */}
        <aside className={`shop-sidebar ${sidebarOpen ? "open" : ""}`}>
          <div className="sidebar-header">
            <h3>Filters</h3>
            <button className="sidebar-close" onClick={() => setSidebarOpen(false)}>
              <X size={18} />
            </button>
          </div>

          {/* Search */}
          <div className="sidebar-section">
            <label className="sidebar-label">Search</label>
            <form className="sidebar-search" onSubmit={handleSearchSubmit}>
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="search-input"
              />
              {searchInput && (
                <button type="button" className="search-clear" onClick={handleClearSearch}>
                  <X size={14} />
                </button>
              )}
            </form>
          </div>

          {/* Sort (Desktop) */}
          <div className="sidebar-section desktop-only">
            <label className="sidebar-label">Sort By</label>
            <div className="sort-wrapper">
              <ArrowUpDown size={14} className="sort-icon" />
              <select
                value={activeSort}
                onChange={handleSortChange}
                className="shop-sort-select"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Categories */}
          <div className="sidebar-section">
            <label className="sidebar-label">Categories</label>
            <div className="category-list">
              <button
                className={`category-chip ${!activeCategory ? "active" : ""}`}
                onClick={() => updateParams({ category: "", page: "" })}
              >
                All Categories
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`category-chip ${activeCategory === cat ? "active" : ""}`}
                  onClick={() => handleCategoryClick(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Active Filters */}
          {activeFilterCount > 0 && (
            <div className="sidebar-section">
              <div className="sidebar-label-row">
                <label className="sidebar-label">Active Filters</label>
                <button
                  className="clear-all-btn"
                  onClick={() => {
                    setSearchInput("");
                    setSearchParams({});
                  }}
                >
                  Clear all
                </button>
              </div>
              <div className="active-filters">
                {searchQuery && (
                  <span className="active-filter-tag">
                    "{searchQuery}"
                    <button onClick={handleClearSearch}><X size={12} /></button>
                  </span>
                )}
                {activeCategory && (
                  <span className="active-filter-tag">
                    {activeCategory}
                    <button onClick={() => updateParams({ category: "", page: "" })}><X size={12} /></button>
                  </span>
                )}
              </div>
            </div>
          )}
        </aside>

        {/* Main Content */}
        <main className="shop-main">
          {/* Desktop Top Bar */}
          <div className="shop-top-bar desktop-only">
            <div className="shop-top-left">
              <SlidersHorizontal size={16} />
              <span className="active-filter-count">{activeFilterCount} active filters</span>
            </div>
            <div className="shop-top-right">
              <ArrowUpDown size={14} />
              <select
                value={activeSort}
                onChange={handleSortChange}
                className="shop-sort-select"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {loading ? (
            <div className="shop-grid">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="skeleton" style={{
                  paddingTop: "130%",
                  borderRadius: 12,
                  background: "linear-gradient(90deg, #1b1b1b 25%, #222 50%, #1b1b1b 75%)",
                  backgroundSize: "200% 100%",
                  animation: "shimmer 1.5s ease-in-out infinite",
                }} />
              ))}
            </div>
          ) : products.length > 0 ? (
            <div className="shop-grid">
              {products.map((product, idx) => (
                <div key={product._id} className="animate-in-up" style={{ animationDelay: `${(idx % 4) * 0.08}s` }}>
                  <ProductCard product={product} />
                </div>
              ))}
            </div>
          ) : (
            <div className="shop-empty">
              <div className="shop-empty-icon">
                <Search size={32} />
              </div>
              <h3>No products found</h3>
              <p>Try adjusting your search or filter criteria</p>
              <button className="btn" onClick={() => { setSearchInput(""); setSearchParams({}); }}>
                Clear all filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {pagination && pagination.pages > 1 && (
            <div className="shop-pagination">
              <button
                className="page-btn"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={!pagination.hasPrev}
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              <div className="page-numbers">
                {Array.from({ length: pagination.pages }, (_, i) => i + 1)
                  .filter((p) => {
                    // Show first, last, and pages around current
                    return p === 1 ||
                      p === pagination.pages ||
                      Math.abs(p - currentPage) <= 2;
                  })
                  .reduce((acc, p, idx, arr) => {
                    if (idx > 0 && p - arr[idx - 1] > 1) {
                      acc.push("ellipsis");
                    }
                    acc.push(p);
                    return acc;
                  }, [])
                  .map((p, idx) =>
                    p === "ellipsis" ? (
                      <span key={`e-${idx}`} className="page-ellipsis">...</span>
                    ) : (
                      <button
                        key={p}
                        className={`page-num ${currentPage === p ? "active" : ""}`}
                        onClick={() => handlePageChange(p)}
                      >
                        {p}
                      </button>
                    )
                  )}
              </div>

              <button
                className="page-btn"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={!pagination.hasNext}
              >
                Next
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Shop;
