import React from "react";

const UpgradeModal = ({ onClose }) => {
  return (
    <div className="upgrade-overlay">
      <div className="upgrade-modal">
        {/* CLOSE BUTTON */}
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        {/* HEADER */}
        <h2>Upgrade to Premium</h2>
        <p className="subtitle">
          You’ve reached your free listing limit. Upgrade to continue selling.
        </p>

        {/* PLANS */}
        <div className="plans">
          <div className="plan-card">
            <h3>1 Month</h3>
            <p className="price">₹49</p>
            <p className="desc">Access to 50 listings</p>
            <button>Upgrade</button>
          </div>

          <div className="plan-card highlight">
            <h3>3 Months</h3>
            <p className="price">₹99</p>
            <p className="desc">Best value plan</p>
            <button>Upgrade</button>
          </div>

          <div className="plan-card">
            <h3>1 Year</h3>
            <p className="price">₹299</p>
            <p className="desc">Unlimited listings</p>
            <button>Upgrade</button>
          </div>
        </div>
        <p style={{ marginTop: "15px", fontSize: "12px", color: "#64748b" }}>
          Payments will be enabled in future updates.
        </p>
      </div>

      {/* STYLES */}
      <style>{`
        .upgrade-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.7);
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }

        .upgrade-modal {
          background: #0f172a;
          padding: 30px;
          border-radius: 16px;
          width: 90%;
          max-width: 700px;
          color: white;
          position: relative;
          text-align: center;
          border: 1px solid rgba(148,163,184,0.2);
        }

        .close-btn {
          position: absolute;
          top: 12px;
          right: 15px;
          background: transparent;
          border: none;
          color: white;
          font-size: 22px;
          cursor: pointer;
        }

        .upgrade-modal h2 {
          font-size: 26px;
          margin-bottom: 8px;
        }

        .subtitle {
          color: #94a3b8;
          font-size: 14px;
          margin-bottom: 25px;
        }

        .plans {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .plan-card {
          background: rgba(30,41,59,0.8);
          padding: 20px;
          border-radius: 12px;
          border: 1px solid rgba(148,163,184,0.15);
          transition: 0.3s;
        }

        .plan-card:hover {
          transform: translateY(-4px);
          border-color: #3b82f6;
        }

        .plan-card h3 {
          margin-bottom: 10px;
        }

        .price {
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 8px;
          color: #3b82f6;
        }

        .desc {
          font-size: 13px;
          color: #94a3b8;
          margin-bottom: 15px;
        }

        .plan-card button {
          padding: 8px 14px;
          border: none;
          border-radius: 8px;
          background: #3b82f6;
          color: white;
          cursor: pointer;
        }

        .highlight {
          border: 2px solid #3b82f6;
        }

        @media (max-width: 768px) {
          .plans {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default UpgradeModal;
