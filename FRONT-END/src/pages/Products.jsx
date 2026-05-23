import React, { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import ProductCard from "./ProductCard";
import { toast } from "react-toastify";

const Products = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const getCategories = async () => {
      try {
        const res = await apiClient.get("/addProduct/get-category");
        setCategories(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };

    getCategories();
  }, []);

  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    min: "",
    max: "",
    inStock: "",
  });

  const [loading, setLoading] = useState(false);

  // 🔥 Fetch Products
  const fetchProducts = async () => {
    try {
      setLoading(true);

      const query = new URLSearchParams(filters).toString();
      const res = await apiClient.get(`/products/get-all?${query}`);

      console.log("Products:", res);

      setProducts(res.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [filters]);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleWishlist = async (id) => {
    try {
      await apiClient.post(`/auth/wishlist/${id}`);
      toast.success("Added to wishlist");
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  console.log(products);

  return (
    <div className="page">
      {/* 🔝 TOP BAR */}
      <div className="top-bar">
        <input
          type="text"
          name="search"
          placeholder="Search products..."
          onChange={handleChange}
          className="search-input"
        />

        <div className="filters">
          <select name="category" onChange={handleChange}>
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            name="min"
            type="number"
            placeholder="Min ₹"
            onChange={handleChange}
            min={"1"}
          />
          <input
            name="max"
            type="number"
            placeholder="Max ₹"
            onChange={handleChange}
            min={"1"}
          />

          <select name="inStock" onChange={handleChange}>
            <option value="">Stock</option>
            <option value="true">In Stock</option>
            <option value="false">Out</option>
          </select>

          {/* CLEAR BUTTON */}
          <button
            className="clear-btn"
            onClick={() =>
              setFilters({
                search: "",
                category: "",
                min: "",
                max: "",
                inStock: "",
              })
            }
          >
            Clear
          </button>
        </div>
      </div>

      {/* 📦 PRODUCTS */}
      {loading ? (
        <div className="loader">
          <div className="spinner"></div>
          Loading products...
        </div>
      ) : products.length > 0 ? (
        <div className="grid">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} onWishlist={handleWishlist} />
          ))}
        </div>
      ) : (
        <div className="empty-box">
          <h3>No products found</h3>
          <p>Try adjusting your filters</p>
        </div>
      )}

      {/* 🎨 STYLES */}
      <style>{`
      .page {
        padding: 25px;
        color: white;
      }

      /* 🔝 TOP BAR */
      .top-bar {
        position: sticky;
        top: 0;
        z-index: 10;
        background: rgba(15, 23, 42, 0.95);
        backdrop-filter: blur(10px);
        padding-bottom: 15px;
        margin-bottom: 20px;
      }

      /* SEARCH */
      .search-input {
        width: 100%;
        padding: 14px 16px;
        border-radius: 10px;
        border: 1px solid #334155;
        background: #1e293b;
        color: white;
        font-size: 14px;
        transition: 0.25s;
      }

      .search-input:focus {
        border-color: #3b82f6;
        box-shadow: 0 0 0 2px rgba(59,130,246,0.3);
      }

      /* FILTERS */
      .filters {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
        margin-top: 12px;
      }

      .filters select,
      .filters input {
        padding: 10px;
        border-radius: 8px;
        border: 1px solid #334155;
        background: #1e293b;
        color: white;
        font-size: 13px;
        transition: 0.2s;
      }

      .filters select:hover,
      .filters input:hover {
        border-color: #3b82f6;
      }

      /* CLEAR BUTTON */
      .clear-btn {
        background: transparent;
        border: 1px solid #ef4444;
        color: #ef4444;
        padding: 8px 14px;
        border-radius: 8px;
        cursor: pointer;
        transition: 0.2s;
      }

      .clear-btn:hover {
        background: #ef4444;
        color: white;
      }

      /* GRID */
      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 22px;
      }

      /* LOADER */
      .loader {
        text-align: center;
        margin-top: 60px;
        color: #93c5fd;
        font-size: 16px;
      }

      .spinner {
        margin: 0 auto 10px;
        width: 30px;
        height: 30px;
        border: 3px solid #334155;
        border-top: 3px solid #3b82f6;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      }

      @keyframes spin {
        to {
          transform: rotate(360deg);
        }
      }

      /* EMPTY */
      .empty-box {
        grid-column: 1 / -1;
        text-align: center;
        padding: 50px;
        background: #1e293b;
        border-radius: 12px;
        opacity: 0.8;
      }

      .empty-box h3 {
        margin-bottom: 8px;
        color: #e2e8f0;
      }

      .empty-box p {
        color: #94a3b8;
        font-size: 14px;
      }
    `}</style>
    </div>
  );
};

export default Products;
