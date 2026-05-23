import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchOrders = async () => {
    try {
      const res = await apiClient.get("/orders/buyer");
      setOrders(res.data.data);
    } catch (err) {
      console.log(err);
      toast.error("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="page">
      <h2 className="title">My Orders</h2>

      {loading ? (
        <div className="loader">Loading your orders...</div>
      ) : orders.length === 0 ? (
        <div className="empty">
          <h3>No orders yet</h3>
          <p>Start exploring products and place your first order 🚀</p>
        </div>
      ) : (
        <div className="list">
          {orders.map((order) => (
            <div
              key={order._id}
              className="card"
              onClick={() => {
                if (order.product?._id) {
                  navigate(`/product/${order.product._id}`);
                } else {
                  toast.info("Product no longer available");
                }
              }}
            >
              {/* PRODUCT IMAGE */}
              <img
                src={
                  order.product?.images?.[0]?.url ||
                  "https://via.placeholder.com/150"
                }
                alt="product"
                className="image"
              />

              {/* DETAILS */}
              <div className="content">
                <h3>{order.product?.title}</h3>
                <p className="price">₹ {order.product?.price}</p>

                {/* STATUS */}
                <span
                  className={`status ${
                    order.status === "pending"
                      ? "pending"
                      : order.status === "accepted"
                        ? "accepted"
                        : "rejected"
                  }`}
                >
                  {order.status}
                </span>

                {/* CONTACT INFO (ONLY WHEN ACCEPTED) */}
                {order.status === "accepted" && (
                  <div className="contact">
                    <p>Seller: {order.seller?.userName}</p>
                    <p>Email: {order.seller?.email}</p>
                    {order.seller?.phone ? (
                      <p>Phone: {order.seller.phone}</p>
                    ) : (
                      <p>Phone: Not provided</p>
                    )}
                  </div>
                )}

                {/* REJECT MESSAGE */}
                {order.status === "rejected" && (
                  <p className="rejected-msg">Seller rejected this order</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 🎨 STYLES */}
      <style>{`
        .page {
          min-height: 100vh;
          padding: 25px;
          background: #0f172a;
          color: white;
        }

        .title {
          font-size: 24px;
          margin-bottom: 20px;
        }

        /* LIST */
        .list {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        /* CARD */
        .card {
          display: flex;
          gap: 15px;
          background: #1e293b;
          padding: 12px;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.4);
          transition: 0.2s;
        }

        .card:hover {
          transform: translateY(-2px);
        }

        /* IMAGE */
        .image {
          width: 120px;
          height: 100px;
          object-fit: cover;
          border-radius: 8px;
        }

        /* CONTENT */
        .content {
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }

        .content h3 {
          font-size: 16px;
        }

        .price {
          color: #60a5fa;
          font-weight: bold;
          margin: 4px 0;
        }

        /* STATUS */
        .status {
          width: fit-content;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 12px;
          margin-top: 6px;
        }

        .pending {
          background: rgba(251,191,36,0.2);
          color: #fbbf24;
        }

        .accepted {
          background: rgba(34,197,94,0.2);
          color: #22c55e;
        }

        .rejected {
          background: rgba(239,68,68,0.2);
          color: #ef4444;
        }

        /* CONTACT */
        .contact {
          margin-top: 8px;
          font-size: 13px;
          color: #cbd5f5;
          background: rgba(59,130,246,0.1);
          padding: 8px;
          border-radius: 6px;
          border: 1px solid #3b82f6;
        }

        /* REJECT TEXT */
        .rejected-msg {
          margin-top: 8px;
          font-size: 13px;
          color: #f87171;
        }

        /* LOADER */
        .loader {
          text-align: center;
          margin-top: 50px;
          color: #93c5fd;
        }

        /* EMPTY */
        .empty {
          margin-top: 60px;
          text-align: center;
          background: #1e293b;
          padding: 30px;
          border-radius: 12px;
          opacity: 0.9;
        }

        .empty h3 {
          margin-bottom: 8px;
        }

        .empty p {
          color: #94a3b8;
        }

        .card {
  cursor: pointer;
}

.card:hover {
  transform: translateY(-3px) scale(1.01);
}
      `}</style>
    </div>
  );
};

export default Order;
