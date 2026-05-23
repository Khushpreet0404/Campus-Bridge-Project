import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";

const MyListings = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const [openOrders, setOpenOrders] = useState({});

  // ✅ FETCH PRODUCTS
  const fetchMyProducts = async () => {
    try {
      const res = await apiClient.get("/products/get-mylisting");
      setProducts(res.data.data);
    } catch (err) {
      toast.error("Failed to fetch your listings");
    } finally {
      setLoading(false);
    }
  };

  // ✅ FETCH SELLER ORDERS
  const fetchOrders = async () => {
    try {
      const res = await apiClient.get("/orders/seller");
      setOrders(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  // ✅ GET ORDERS FOR EACH PRODUCT (MULTIPLE SUPPORT)
  const getOrdersForProduct = (productId) => {
    return orders.filter((o) => o.product?._id === productId);
  };

  // ✅ ACCEPT ORDER
  const acceptOrder = async (id) => {
    try {
      await apiClient.post(`/orders/accept/${id}`);
      toast.success("Order accepted");

      fetchOrders();
      fetchMyProducts(); // update quantity / stock
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to accept");
    }
  };

  // ✅ REJECT ORDER
  const rejectOrder = async (id) => {
    try {
      await apiClient.post(`/orders/reject/${id}`);
      toast.success("Order rejected");

      fetchOrders();
    } catch (err) {
      toast.error("Failed to reject");
    }
  };

  // ✅ DELETE PRODUCT
  const handleDelete = (id) => {
    toast.info(
      ({ closeToast }) => (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <span>Delete this product?</span>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              onClick={async () => {
                try {
                  await apiClient.delete(`/products/delete/${id}`);
                  setProducts((prev) => prev.filter((p) => p._id !== id));
                  toast.success("Product deleted");
                } catch {
                  toast.error("Delete failed");
                }
                closeToast();
              }}
              style={{
                background: "#ef4444",
                color: "white",
                border: "none",
                padding: "6px 10px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Yes
            </button>

            <button
              onClick={closeToast}
              style={{
                background: "#334155",
                color: "white",
                border: "none",
                padding: "6px 10px",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      ),
      { autoClose: false, closeOnClick: false, draggable: false },
    );
  };

  useEffect(() => {
    fetchMyProducts();
    fetchOrders();
  }, []);

  return (
    <div className="page">
      {/* HEADER */}
      <div className="header">
        <h1>My Listing Products</h1>
        <p>Your added items, ready when you are 🚀</p>
      </div>

      {loading ? (
        <div className="loader">Loading your products...</div>
      ) : products.length === 0 ? (
        <div className="empty">
          <div className="empty-box">
            <img
              src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
              alt="empty"
            />

            <h2>No listings yet</h2>
            <p>
              You haven’t added any products yet.
              <br />
              Start selling and reach students on campus 🚀
            </p>

            <button onClick={() => (window.location.href = "/addProduct")}>
              + Add Product
            </button>
          </div>
        </div>
      ) : (
        <div className="grid">
          {products.map((p) => {
            const productOrders = getOrdersForProduct(p._id);

            return (
              <div key={p._id} className="card">
                {/* IMAGE */}
                <img
                  src={p.images?.[0]?.url || "https://via.placeholder.com/300"}
                  alt={p.title}
                  className="image"
                />

                {/* INFO */}
                <div className="content">
                  <h3>{p.title}</h3>
                  <p className="price">₹ {p.price}</p>

                  <span className={`stock ${p.inStock ? "in" : "out"}`}>
                    {p.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                {/* DELETE */}
                <button className="delete" onClick={() => handleDelete(p._id)}>
                  Delete
                </button>

                {/* 🧠 ORDERS SECTION */}
                <div className="orders">
                  {/* 🔘 BUTTON (always visible) */}
                  <button
                    className="view-orders"
                    onClick={() =>
                      setOpenOrders((prev) => ({
                        ...prev,
                        [p._id]: !prev[p._id],
                      }))
                    }
                  >
                    {openOrders[p._id]
                      ? "Hide Orders"
                      : `View Orders (${productOrders.length})`}
                  </button>

                  {/* 📦 DROPDOWN (only when clicked) */}
                  {openOrders[p._id] && (
                    <div className="orders-dropdown">
                      {productOrders.length === 0 ? (
                        <span className="no-order">No Orders</span>
                      ) : (
                        productOrders.map((order) => (
                          <div key={order._id} className="order-box">
                            <p className="buyer">👤 {order.buyer?.userName}</p>

                            <span className={`status ${order.status}`}>
                              {order.status}
                            </span>

                            {order.status === "pending" && (
                              <div className="btns">
                                <button
                                  className="accept"
                                  onClick={() => acceptOrder(order._id)}
                                >
                                  Accept
                                </button>
                                <button
                                  className="reject"
                                  onClick={() => rejectOrder(order._id)}
                                >
                                  Reject
                                </button>
                              </div>
                            )}

                            {order.status === "accepted" && (
                              <div className="contact">
                                <p>Email: {order.buyer?.email}</p>
                              </div>
                            )}

                            {order.status === "rejected" && (
                              <p className="rejected">Rejected</p>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 🎨 STYLES */}
      <style>{`
        .page {
          min-height: 100vh;
          padding: 25px;
          color: white;
        }

        .title {
          margin-bottom: 20px;
          font-size: 24px;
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

        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 20px;
        }

        .card {
          background: #1e293b;
          border-radius: 12px;
          overflow: hidden;
          padding-bottom: 10px;
        }

        .image {
          width: 100%;
          height: 180px;
          object-fit: cover;
        }

        .content {
          padding: 12px;
        }

        .price {
          color: #60a5fa;
          font-weight: bold;
        }

        .stock.in {
          color: #22c55e;
        }

        .stock.out {
          color: #ef4444;
        }

        .delete {
          width: 90%;
          margin: 10px auto;
          display: block;
          padding: 8px;
          background: #ef4444;
          border: none;
          border-radius: 6px;
          color: white;
          cursor: pointer;
        }

        /* ORDERS */
        .orders {
          padding: 10px;
          border-top: 1px solid #334155;
        }

        .order-box {
          background: #020617;
          padding: 8px;
          border-radius: 6px;
          margin-bottom: 8px;
        }

        .buyer {
          font-size: 13px;
        }

        .status {
          font-size: 12px;
        }

        .status.pending { color: #fbbf24; }
        .status.accepted { color: #22c55e; }
        .status.rejected { color: #ef4444; }

        .btns {
          display: flex;
          gap: 6px;
          margin-top: 6px;
        }

        .accept {
          flex: 1;
          background: #22c55e;
          border: none;
          color: white;
          padding: 5px;
          border-radius: 4px;
          cursor: pointer;
        }

        .reject {
          flex: 1;
          background: #ef4444;
          border: none;
          color: white;
          padding: 5px;
          border-radius: 4px;
          cursor: pointer;
        }

        .contact {
          font-size: 12px;
          margin-top: 6px;
        }

        .no-order {
          font-size: 12px;
          color: #94a3b8;
        }
          .empty {
            margin-top: 80px;
            display: flex;
            justify-content: center;
          }

          .empty-box {
            text-align: center;
            background: #1e293b;
            padding: 40px;
            border-radius: 16px;
            max-width: 400px;
            width: 100%;
            box-shadow: 0 20px 50px rgba(0,0,0,0.5);
            animation: fadeIn 0.4s ease-in-out;
          }

          .empty-box img {
            width: 100px;
            margin-bottom: 15px;
            opacity: 0.8;
          }

          .empty-box h2 {
            margin-bottom: 10px;
            color: #e2e8f0;
          }

          .empty-box p {
            color: #94a3b8;
            font-size: 14px;
            margin-bottom: 20px;
          }

          .empty-box button {
            padding: 10px 18px;
            border-radius: 8px;
            border: none;
            background: linear-gradient(135deg, #3b82f6, #2563eb);
            color: white;
            cursor: pointer;
            transition: 0.3s;
          }

          .empty-box button:hover {
            transform: scale(1.05);
            box-shadow: 0 10px 20px rgba(59,130,246,0.4);
          }

          /* subtle animation */
          @keyframes fadeIn {
            from {
              opacity: 0;
              transform: translateY(10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }


          .view-orders {
  width: 100%;
  padding: 6px;
  border-radius: 6px;
  border: 1px solid #3b82f6;
  background: transparent;
  color: #3b82f6;
  cursor: pointer;
}

.orders-dropdown {
  margin-top: 8px;
  max-height: 150px;
  overflow-y: auto;
}


      `}</style>
    </div>
  );
};

export default MyListings;
