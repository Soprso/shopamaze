import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Package,
  Plus,
  Edit3,
  Trash2,
  Search,
  ChevronLeft,
  ChevronRight,
  X,
  Image,
  Loader,
} from "lucide-react";
import "../styles/admin.css";

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
  });
  const [formError, setFormError] = useState("");

  const getToken = () => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo") || "{}");
    return userInfo.token;
  };

  const fetchProducts = async (p, s) => {
    setLoading(true);
    try {
      const params = new URLSearchParams({ page: p || page, limit: "20" });
      if (s || search) params.set("search", s || search);
      const token = getToken();
      const res = await fetch(`/api/products?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setProducts(data.products || []);
      setPagination(data.pagination || null);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchProducts(1, searchInput);
  };

  const clearSearch = () => {
    setSearchInput("");
    setSearch("");
    setPage(1);
    fetchProducts(1, "");
  };

  const openCreate = () => {
    setEditProduct(null);
    setForm({ name: "", description: "", price: "", category: "", stock: "" });
    setFormError("");
    setShowModal(true);
  };

  const openEdit = (product) => {
    setEditProduct(product);
    setForm({
      name: product.name,
      description: product.description,
      price: product.price.toString(),
      category: product.category,
      stock: product.stock.toString(),
    });
    setFormError("");
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const token = getToken();
      const res = await fetch(`/api/products/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        fetchProducts();
      }
    } catch (error) {
      console.error("Failed to delete product:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    // Validation
    if (!form.name || !form.description || !form.price || !form.category || !form.stock) {
      setFormError("All fields are required");
      return;
    }

    const price = parseFloat(form.price);
    const stock = parseInt(form.stock, 10);
    if (isNaN(price) || price <= 0) {
      setFormError("Price must be a positive number");
      return;
    }
    if (isNaN(stock) || stock < 0) {
      setFormError("Stock must be a valid number");
      return;
    }

    setSaving(true);
    try {
      const token = getToken();
      const url = editProduct
        ? `/api/products/${editProduct._id}`
        : "/api/products";
      const method = editProduct ? "PUT" : "POST";

      // Use FormData for potential image upload
      const formData = new FormData();
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("price", price.toString());
      formData.append("category", form.category);
      formData.append("stock", stock.toString());

      // If user selected a new image file
      const fileInput = document.getElementById("product-image");
      if (fileInput?.files[0]) {
        formData.append("image", fileInput.files[0]);
      }

      const res = await fetch(url, {
        method,
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });

      if (res.ok) {
        setShowModal(false);
        fetchProducts();
      } else {
        const data = await res.json();
        setFormError(data.message || "Failed to save product");
      }
    } catch (error) {
      setFormError("Something went wrong");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="admin-page">
      <header className="admin-page-header">
        <h1>
          <Package size={22} />
          Products
        </h1>
        <button className="admin-btn admin-btn-primary" onClick={openCreate}>
          <Plus size={16} />
          Add Product
        </button>
      </header>

      {/* Search */}
      <form className="admin-search-bar" onSubmit={handleSearch}>
        <Search size={16} className="admin-search-icon" />
        <input
          type="text"
          placeholder="Search products by name..."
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

      {/* Products Table */}
      {loading ? (
        <div className="admin-loading">
          <Loader size={24} className="spin" />
          Loading products...
        </div>
      ) : products.length === 0 ? (
        <div className="admin-empty">
          <Package size={40} />
          <h3>No products found</h3>
          <p>Add your first product to get started</p>
          <button className="admin-btn admin-btn-primary" onClick={openCreate}>
            <Plus size={16} />
            Add Product
          </button>
        </div>
      ) : (
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Rating</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id}>
                  <td>
                    <div className="admin-product-thumb">
                      <img src={p.imageUrl} alt={p.name} />
                    </div>
                  </td>
                  <td className="admin-product-name">{p.name}</td>
                  <td><span className="admin-category-tag">{p.category}</span></td>
                  <td className="admin-price">${p.price.toFixed(2)}</td>
                  <td>
                    <span className={`admin-stock-badge ${p.stock > 0 ? "in-stock" : "out-of-stock"}`}>
                      {p.stock}
                    </span>
                  </td>
                  <td>{p.ratings ?? 0} ({p.numReviews ?? 0})</td>
                  <td>
                    <div className="admin-actions">
                      <button className="admin-icon-btn edit" onClick={() => openEdit(p)} title="Edit">
                        <Edit3 size={15} />
                      </button>
                      <button className="admin-icon-btn delete" onClick={() => handleDelete(p._id)} title="Delete">
                        <Trash2 size={15} />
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
      {pagination && pagination.pages > 1 && (
        <div className="admin-pagination">
          <button
            className="admin-page-btn"
            disabled={!pagination.hasPrev}
            onClick={() => setPage((p) => p - 1)}
          >
            <ChevronLeft size={16} />
            Previous
          </button>
          <div className="admin-page-numbers">
            {Array.from({ length: pagination.pages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === pagination.pages || Math.abs(p - page) <= 2)
              .reduce((acc, p, idx, arr) => {
                if (idx > 0 && p - arr[idx - 1] > 1) acc.push("...");
                acc.push(p);
                return acc;
              }, [])
              .map((p, i) =>
                p === "..." ? (
                  <span key={`e-${i}`} className="admin-page-ellipsis">...</span>
                ) : (
                  <button
                    key={p}
                    className={`admin-page-num ${page === p ? "active" : ""}`}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </button>
                )
              )}
          </div>
          <button
            className="admin-page-btn"
            disabled={!pagination.hasNext}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* Create/Edit Modal */}
      {showModal && (
        <div className="admin-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="admin-modal" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h2>{editProduct ? "Edit Product" : "Add Product"}</h2>
              <button className="admin-modal-close" onClick={() => setShowModal(false)}>
                <X size={18} />
              </button>
            </div>

            {formError && <div className="admin-form-error">{formError}</div>}

            <form onSubmit={handleSubmit} className="admin-form">
              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label>Product Name</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g., Wireless Headphones"
                    className="admin-form-input"
                  />
                </div>
                <div className="admin-form-group">
                  <label>Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="admin-form-input"
                  >
                    <option value="">Select category</option>
                    {["Electronics", "Wearables", "Footwear", "Accessories", "Home", "Beauty", "Sports & Outdoors", "Books", "Kitchen", "Toys & Games"].map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="admin-form-group">
                <label>Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="Product description..."
                  className="admin-form-input admin-form-textarea"
                  rows={3}
                />
              </div>

              <div className="admin-form-row">
                <div className="admin-form-group">
                  <label>Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value })}
                    placeholder="0.00"
                    className="admin-form-input"
                  />
                </div>
                <div className="admin-form-group">
                  <label>Stock</label>
                  <input
                    type="number"
                    min="0"
                    value={form.stock}
                    onChange={(e) => setForm({ ...form, stock: e.target.value })}
                    placeholder="0"
                    className="admin-form-input"
                  />
                </div>
                <div className="admin-form-group">
                  <label>Image (optional)</label>
                  <label className="admin-file-input">
                    <Image size={16} />
                    <span>Choose file</span>
                    <input type="file" id="product-image" accept="image/*" hidden />
                  </label>
                </div>
              </div>

              <div className="admin-form-actions">
                <button type="button" className="admin-btn admin-btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="admin-btn admin-btn-primary" disabled={saving}>
                  {saving ? "Saving..." : editProduct ? "Update Product" : "Create Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
