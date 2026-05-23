import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";

const ProductDetails = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [loading, setLoading] = useState(true);

  const [showConfirm, setShowConfirm] = useState(false); //

  const fetchProduct = async () => {
    try {
      const res = await apiClient.get(`/products/${id}`);
      setProduct(res.data.data);

      // set default image
      setSelectedImage(res.data.data.images?.[0]?.url);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) return <h2 style={{ color: "white" }}>Loading...</h2>;
  if (!product) return <h2 style={{ color: "white" }}>Product not found</h2>;

  const handleWishlist = async () => {
    try {
      await apiClient.post(`/auth/wishlist/${product._id}`);
      toast.success("Added to wishlist");
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  // const handleBuy = async (id) => {
  //   try {
  //     await apiClient.post(`/orders/place/${id}`);
  //     toast.success("Order placed");
  //   } catch (err) {
  //     toast.error(err.response?.data?.message);
  //   }
  // };

  const confirmOrder = async () => {
    try {
      await apiClient.post(`/orders/place/${product._id}`);
      toast.success("Order placed successfully");
      setShowConfirm(false);
    } catch (err) {
      toast.error(err.response?.data?.message);
    }
  };

  return (
    <div className="page">
      <div className="container">
        {/* LEFT - IMAGES */}
        <div className="left">
          <div className="main-img">
            <img src={selectedImage} />
          </div>

          <div className="thumbs">
            {product.images?.map((img, i) => (
              <img
                key={i}
                src={img.url}
                className={selectedImage === img.url ? "active" : ""}
                onClick={() => setSelectedImage(img.url)}
              />
            ))}
          </div>
        </div>

        {/* RIGHT - DETAILS */}
        <div className="right">
          <h1>{product.title}</h1>

          <p className="category">{product.category}</p>

          <div className="price">₹{product.price}</div>

          <div className={`stock ${product.inStock ? "in" : "out"}`}>
            {product.inStock ? "In Stock" : "Out of Stock"}
          </div>

          <p className="desc">{product.description}</p>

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
              {product.seller?.userName || "Miro"}
            </div>
          </div>

          {/* ACTIONS */}
          <div className="actions">
            <button
              className="buy"
              disabled={!product.inStock}
              onClick={() => setShowConfirm(true)}
            >
              Buy Now
            </button>

            <button className="wishlist" onClick={handleWishlist}>
              ♡ Add to Wishlist
            </button>
          </div>
        </div>
      </div>

      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Confirm Order</h3>
            <p>Are you sure you want to buy this product?</p>

            <div className="modal-actions">
              <button className="confirm-btn" onClick={confirmOrder}>
                Yes, Confirm
              </button>

              <button
                className="cancel-btn"
                onClick={() => setShowConfirm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STYLES */}
      <style>{`
        .page {
          background: #0f172a;
          min-height: 100vh;
          padding: 30px;
          color: white;
        }

        .container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          max-width: 1100px;
          margin: auto;
          background: #1e293b;
          padding: 30px;
          border-radius: 16px;
          box-shadow: 0 20px 50px rgba(0,0,0,0.5);
        }

        /* LEFT */
        .main-img {
          height: 350px;
          border-radius: 12px;
          overflow: hidden;
          margin-bottom: 15px;
        }

        .main-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .thumbs {
          display: flex;
          gap: 10px;
        }

        .thumbs img {
          width: 70px;
          height: 70px;
          object-fit: cover;
          border-radius: 8px;
          cursor: pointer;
          opacity: 0.6;
          transition: 0.2s;
        }

        .thumbs img:hover {
          opacity: 1;
        }

        .thumbs img.active {
          border: 2px solid #3b82f6;
          opacity: 1;
        }

        /* RIGHT */
        .right h1 {
          font-size: 26px;
          margin-bottom: 10px;
        }

        .category {
          color: #94a3b8;
          margin-bottom: 10px;
        }

        .price {
          font-size: 28px;
          font-weight: bold;
          color: #60a5fa;
          margin-bottom: 10px;
        }

        .stock.in {
          color: #22c55e;
          margin-bottom: 15px;
        }

        .stock.out {
          color: red;
          margin-bottom: 15px;
        }

        .desc {
          color: #cbd5f5;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        /* BUTTONS */
        .actions {
          display: flex;
          gap: 15px;
        }

        .buy {
          flex: 1;
          padding: 14px;
          border-radius: 10px;
          border: none;
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
          font-size: 16px;
          cursor: pointer;
          transition: 0.3s;
        }

        .buy:hover {
          transform: scale(1.05);
          box-shadow: 0 10px 25px rgba(59,130,246,0.4);
        }

        .wishlist {
          flex: 1;
          padding: 14px;
          border-radius: 10px;
          border: 1px solid #334155;
          background: transparent;
          color: white;
          cursor: pointer;
          transition: 0.2s;
        }

        .wishlist:hover {
          border-color: #3b82f6;
          color: #3b82f6;
        }

        .buy:disabled {
          background: gray;
          cursor: not-allowed;
        }

        /* RESPONSIVE */
        @media(max-width: 768px) {
          .container {
            grid-template-columns: 1fr;
          }
        }

.seller-info {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 8px;
  margin-bottom: 25px;
}

.seller-img {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  object-fit: cover;
  border: 1px solid #334155;
}

.seller-name {
  font-size: 20px;
  color: #94a3b8;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal {
  background: #1e293b;
  padding: 25px;
  border-radius: 12px;
  width: 300px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0,0,0,0.5);
}

.modal h3 {
  margin-bottom: 10px;
}

.modal p {
  color: #94a3b8;
  margin-bottom: 20px;
}

.modal-actions {
  display: flex;
  gap: 10px;
}

.confirm-btn {
  flex: 1;
  padding: 10px;
  background: #22c55e;
  border: none;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

.cancel-btn {
  flex: 1;
  padding: 10px;
  background: transparent;
  border: 1px solid #334155;
  color: white;
  border-radius: 6px;
  cursor: pointer;
}

      `}</style>
    </div>
  );
};

export default ProductDetails;
