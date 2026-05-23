import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="card">

        <h1 className="code">404</h1>

        <h2 className="title">Oops! Page Not Found 😵</h2>

        <p className="desc">
          Looks like you took a wrong turn in CampusBridge 🚧 <br />
          The page you're looking for doesn't exist or has been moved.
        </p>

        <div className="buttons">
          <button onClick={() => navigate("/")} className="home-btn">
            🏠 Go to Home
          </button>

          <button onClick={() => navigate("/")} className="dash-btn">
            📊 Dashboard
          </button>
        </div>

        <p className="funny">
          Maybe the seller already sold this page 😅
        </p>

      </div>

      {/* CSS */}
      <style>{`
        .container {
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #0f172a, #1e3a8a);
          font-family: 'Segoe UI', sans-serif;
          color: white;
          text-align: center;
          padding: 20px;
        }

        .card {
          background: rgba(15, 23, 42, 0.85);
          padding: 50px 40px;
          border-radius: 16px;
          backdrop-filter: blur(10px);
          box-shadow: 0 15px 50px rgba(0,0,0,0.5);
          max-width: 500px;
          width: 100%;
        }

        .code {
          font-size: 90px;
          font-weight: bold;
          color: #60a5fa;
          margin: 0;
        }

        .title {
          margin-top: 10px;
          font-size: 26px;
          color: #e0f2fe;
        }

        .desc {
          margin: 15px 0;
          color: #94a3b8;
          font-size: 15px;
          line-height: 1.5;
        }

        .buttons {
          margin-top: 20px;
          display: flex;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
        }

        button {
          padding: 12px 20px;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: 0.3s;
        }

        .home-btn {
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
        }

        .home-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(59,130,246,0.4);
        }

        .dash-btn {
          background: #1e293b;
          color: #e2e8f0;
        }

        .dash-btn:hover {
          background: #334155;
        }

        .funny {
          margin-top: 25px;
          font-size: 13px;
          color: #64748b;
          font-style: italic;
        }
      `}</style>
    </div>
  );
};

export default NotFound;