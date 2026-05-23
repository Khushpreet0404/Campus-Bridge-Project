import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import ProductCard from "./ProductCard";
import { toast } from "react-toastify";

const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchWishlist = async () => {
    try {
      setLoading(true);
      const res = await apiClient.get("/auth/wishlist");
      console.log("Wishlist: ",res)
      setItems(res.data.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (id) => {
    try {
      await apiClient.delete(`/auth/wishlist/${id}`);
      setItems((prev) => prev.filter((item) => item._id !== id));
      toast.success("Removed from wishlist");
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  return (
    <div className="page">
      {/* HEADER */}
      <div className="header">
        <h1>My Wishlist Products</h1>
        <p>Your saved items, ready when you are 🚀</p>
      </div>

      {/* CONTENT */}
      {loading ? (
        <div className="loader">Loading wishlist...</div>
      ) : items.length === 0 ? (
        <div className="empty">
          <h2>No items in wishlist</h2>
          <p>Start adding products you like ❤️</p>
        </div>
      ) : (
        <div className="grid">
          {items.map((p) => (
            <div className="card-wrapper" key={p._id}>
              <ProductCard product={p} />

              {/* REMOVE BUTTON */}
              <button
                className="remove-btn"
                onClick={() => removeFromWishlist(p._id)}
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}

      {/* STYLES */}
      <style>{`
        .page {
          padding: 30px;
          background: #0f172a;
          min-height: 100vh;
          color: white;
        }

        /* HEADER */
        .header {
          margin-bottom: 30px;
        }

        .header h1 {
          font-size: 32px;
          font-weight: bold;
          background: linear-gradient(135deg, #3b82f6, #60a5fa);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .header p {
          color: #94a3b8;
          margin-top: 5px;
        }

        /* GRID FIX */
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 25px;
        }

        .card-wrapper {
          position: relative;
        }

        /* REMOVE BUTTON */
        .remove-btn {
          width: 100%;
          margin-top: 10px;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid red;
          background: transparent;
          color: red;
          cursor: pointer;
          transition: 0.2s;
        }

        .remove-btn:hover {
          background: rgba(255,0,0,0.1);
        }

        /* LOADER */
        .loader {
          text-align: center;
          font-size: 18px;
          color: #93c5fd;
        }

        /* EMPTY */
        .empty {
          text-align: center;
          margin-top: 80px;
        }

        .empty h2 {
          color: #e2e8f0;
        }

        .empty p {
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
};

export default Wishlist;