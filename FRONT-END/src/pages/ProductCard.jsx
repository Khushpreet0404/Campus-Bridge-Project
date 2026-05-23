import { useNavigate } from "react-router-dom";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";

const ProductCard = ({ product, onWishlist }) => {
  const navigate = useNavigate();

  return (
    <div className="card">
      {/* IMAGE */}
      <div
        className="img-box"
        onClick={() => navigate(`/product/${product._id}`)}
      >
        <img
          src={product.images?.[0]?.url || "https://via.placeholder.com/300"}
          alt={product.title}
        />

        {!product.inStock && <span className="badge">Out of Stock</span>}
      </div>

      {/* CONTENT */}
      <div className="content">
        <h3 className="title">{product.title}</h3>
        <p className="category">{product.category}</p>

        <div className="price-row">
          <span className="price">₹{product.price}</span>
          <span className="stock">
            {product.inStock ? "Available" : "Sold"}
          </span>
        </div>

        {/* SELLER INFO */}
        <div className="seller-info">
          <img
            src={
              product.seller?.profilePic?.url ||
              "https://cdn-icons-png.flaticon.com/256/11753/11753627.png"
            }
            alt="seller"
            className="seller-img"
          />

          <div className="seller-name">
            {product.seller?.userName || "default"}
          </div>
        </div>

        {/* ACTIONS */}
        <div className="actions">
          <button
            className="btn primary"
            disabled={!product.inStock}
            onClick={() => navigate(`/product/${product._id}`)}
          >
            Buy Now
          </button>

          <button
            className="btn secondary"
            onClick={(e) => {
              e.stopPropagation();
              onWishlist(product._id);
            }}
          >
            ♡ Wishlist
          </button>
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .card {
          background: #1e293b;
          border-radius: 14px;
          overflow: hidden;
          transition: 0.3s;
          box-shadow: 0 10px 25px rgba(0,0,0,0.4);
          display: flex;
          flex-direction: column;
        }

        .card:hover {
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 20px 40px rgba(0,0,0,0.6);
        }

        .img-box {
          position: relative;
          height: 180px;
          overflow: hidden;
          cursor: pointer;
        }

        .img-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.3s;
        }

        .card:hover img {
          transform: scale(1.1);
        }

        .badge {
          position: absolute;
          top: 10px;
          left: 10px;
          background: red;
          padding: 5px 10px;
          border-radius: 6px;
          font-size: 12px;
        }

        .content {
          padding: 15px;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .title {
          font-size: 15px;
          color: #e2e8f0;
          font-weight: 600;
        }

        .category {
          font-size: 12px;
          color: #94a3b8;
        }

        .price-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 5px;
        }

        .price {
          font-size: 18px;
          font-weight: bold;
          color: #60a5fa;
        }

        .stock {
          font-size: 12px;
          color: #94a3b8;
        }

        .actions {
          display: flex;
          gap: 8px;
          margin-top: 10px;
        }

        .btn {
          flex: 1;
          padding: 10px;
          border-radius: 8px;
          border: none;
          cursor: pointer;
          font-size: 13px;
          transition: 0.25s;
        }

        .primary {
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
        }

        .primary:hover {
          transform: scale(1.05);
          box-shadow: 0 5px 15px rgba(59,130,246,0.4);
        }

        .secondary {
          background: transparent;
          border: 1px solid #334155;
          color: #cbd5f5;
        }

        .secondary:hover {
          border-color: #3b82f6;
          color: #3b82f6;
        }

        .btn:disabled {
          background: gray;
          cursor: not-allowed;
        }

        .seller-info {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
}

.seller-img {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid #334155;
}

.seller-name {
  font-size: 12px;
  color: #94a3b8;
}

      `}</style>
    </div>
  );
};

export default ProductCard;
