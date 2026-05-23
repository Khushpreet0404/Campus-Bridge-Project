import React, { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { useNavigate } from "react-router-dom";

const Dashboard = ({ user }) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // FETCH DASHBOARD DATA
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await apiClient.get("/dashboard/dashboard-stats");
        setData(res.data);
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <h3 style={{ color: "white" }}>Loading dashboard...</h3>;
  }

  if (!data || !data.orders) {
    return (
      <div className="guest"  >
        <div className="bg-overlay"></div>

        {/* HERO */}
        <div className="hero">
          <h1>CampusBridge</h1>
          <p>
            Your trusted student marketplace for buying & selling within campus.
          </p>

          <div className="buttons">
            <button onClick={() => navigate("/signin")}>Login</button>
            <button className="secondary" onClick={() => navigate("/register")}>
              Create Account
            </button>
          </div>
        </div>

        {/* FEATURES */}
        <div className="guest-grid">
          <div className="guest-card">
            <h3>Buy Easily</h3>
            <p>
              Browse affordable books, gadgets, and study material from
              students.
            </p>
          </div>

          <div className="guest-card">
            <h3>Sell Quickly</h3>
            <p>Turn unused items into money in just a few clicks.</p>
          </div>

          <div className="guest-card">
            <h3>Verified Users</h3>
            <p>Only college-verified students can access the platform.</p>
          </div>

          <div className="guest-card">
            <h3>Secure Deals</h3>
            <p>Order-based contact sharing ensures safe communication.</p>
          </div>
        </div>

        {/* STATS */}
        <div className="guest-stats">
          <div className="guest-stat-card">
            <h4>Active Users</h4>
            <h2>1,250+</h2>
          </div>

          <div className="guest-stat-card">
            <h4>Products Listed</h4>
            <h2>3,480+</h2>
          </div>

          <div className="guest-stat-card">
            <h4>Successful Deals</h4>
            <h2>980+</h2>
          </div>
        </div>

      {/* Styles */}
      <style>
        {`
        /* ================= GUEST DASHBOARD ================= */

.guest {
  min-height: 100vh;
  padding: 40px 20px;
  background: #0b1220;
  color: white;
  position: relative;
}

/* background glow */
.guest .bg-overlay {
  position: absolute;
  inset: 0;
  background: radial-gradient(circle at top, #1d4ed8, transparent 50%),
              radial-gradient(circle at bottom, #0ea5e9, transparent 50%);
  opacity: 0.15;
}

/* HERO */
.guest .hero {
  text-align: center;
  margin-top: 60px;
  position: relative;
  z-index: 1;
}

.guest .hero h1 {
  font-size: 36px;
  font-weight: 700;
}

.guest .hero p {
  color: #94a3b8;
  margin-top: 10px;
}

/* BUTTONS */
.guest .buttons {
  margin-top: 20px;
}

.guest .buttons button {
  padding: 10px 20px;
  margin: 0 8px;
  border-radius: 8px;
  border: none;
  background: #3b82f6;
  color: white;
  cursor: pointer;
}

.guest .buttons .secondary {
  background: transparent;
  border: 1px solid #3b82f6;
}

/* FEATURES */
.guest-grid {
  margin-top: 50px;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 15px;
}

.guest-card {
  background: rgba(30, 41, 59, 0.6);
  padding: 18px;
  border-radius: 12px;
  border: 1px solid rgba(148, 163, 184, 0.15);
}

.guest-card h3 {
  color: #93c5fd;
}

.guest-card p {
  color: #94a3b8;
  font-size: 13px;
}

/* STATS */
.guest-stats {
  margin-top: 40px;
  display: flex;
  gap: 15px;
  justify-content: center;
}

.guest-stat-card {
  background: rgba(30, 41, 59, 0.7);
  padding: 20px;
  border-radius: 12px;
  text-align: center;
}

.guest-stat-card h2 {
  color: #3b82f6;
}

.guest-stat-card h4 {
  color: #94a3b8;
  font-size: 13px;
}
        `}
      </style>

      </div>

    );
  }

  return (
    <div className="dashboard">
      {/* BACKGROUND LAYER */}
      <div className="bg-overlay"></div>

      {/* HEADER */}
      <div className="header">
        <h2>Welcome, {data?.userName}</h2>
      </div>

      {/* STATS GRID */}
      <div className="stats-grid">
        <div className="card simple-card">
          <h3>Orders</h3>

          <div className="big-number">{data.orders?.total}</div>

          <div className="roww">
            <div className="row">
              <span>Pending</span>
              <b>{data.orders?.pending}</b>
            </div>

            <div className="row">
              <span>Accepted</span>
              <b>{data.orders?.accepted}</b>
            </div>

            <div className="row">
              <span>Rejected</span>
              <b>{data.orders?.rejected}</b>
            </div>
          </div>
        </div>

        <div className="card simple-card">
          <h3>Listings</h3>

          <div className="big-number">{data.listings?.total}</div>

          <div className="roww">
            <div className="row">
              <span>Sold</span>
              <b>{data.listings?.sold}</b>
            </div>

            <div className="row">
              <span>Remaining</span>
              <b>{data.listings?.remaining}</b>
            </div>
          </div>
        </div>

        <div className="card highlight-blue">
          <h3>Expense</h3>
          <h2>₹ {data.expense}</h2>
          <p>Total money spent</p>
        </div>

        <div className="card highlight-green">
          <h3>Revenue</h3>
          <h2>₹ {data.revenue}</h2>
          <p>Total earnings</p>
        </div>
      </div>

      {/* CHARTS */}
      <div className="charts">
        <div className="chart-box">
          <h3>Revenue Trend</h3>

          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={data.dailyRevenue}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#3b82f6"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h3>Products Sold Trend</h3>

          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={data.dailyProductsSold}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="sold" fill="#228cc5" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* STYLES */}
      <style>{`
      .dashboard {
        padding: 25px;
        color: white;
        min-height: 100vh;
        position: relative;
        background: #0b1220;
        font-family: sans-serif;
      }

      .bg-overlay {
        position: absolute;
        inset: 0;
        background: radial-gradient(circle at top, #1d4ed8 0%, transparent 40%),
                    radial-gradient(circle at bottom, #0ea5e9 0%, transparent 50%);
        opacity: 0.2;
        z-index: 0;
      }

      .header {
        position: relative;
        z-index: 1;
        margin-bottom: 20px;
      }

      .header h2 {
        font-size: 26px;
        font-weight: 700;
      }

      .header p {
        color: #94a3b8;
        margin-top: 4px;
      }

      /* GRID */
      .stats-grid {
        position: relative;
        z-index: 1;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }

      /* CARDS */
      .card {
        background: rgba(30, 41, 59, 0.8);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(148, 163, 184, 0.15);
        padding: 18px;
        border-radius: 14px;
        transition: 0.3s;
      }

      .card:hover {
        transform: translateY(-3px);
        border-color: #3b82f6;
      }

      .card h3 {
        color: #60a5fa;
        margin-bottom: 12px;
      }

      .value-block {
        display: flex;
        justify-content: space-between;
        font-size: 14px;
        margin-bottom: 10px;
        color: #cbd5e1;
      }

      .value-block b {
        color: white;
        font-size: 20px;
      }

      .mini {
        display: flex;
        justify-content: space-between;
        font-size: 12px;
        color: #94a3b8;
      }

      /* HIGHLIGHT CARDS */
      .highlight-blue h2, .highlight-green h2  {
        color: #3b82f6;
        font-size: 28px;
      }

      .card p {
        color: #94a3b8;
        font-size: 13px;
      }

      /* CHARTS */
      .charts {
        position: relative;
        z-index: 1;
        margin-top: 25px;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
      }

      .chart-box {
        background: rgba(30, 41, 59, 0.8);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(148, 163, 184, 0.15);
        padding: 18px;
        border-radius: 14px;
      }

      .chart-box h3 {
        color: #93c5fd;
        margin-bottom: 12px;
      }

      /* RESPONSIVE */
      @media (max-width: 768px) {
        .stats-grid,
        .charts {
          grid-template-columns: 1fr;
        }
      }

      .stat-card {
  padding: 18px;
}

.simple-card {
  background: rgba(30, 41, 59, 0.6);
  border: 1px solid rgba(148, 163, 184, 0.15);
  padding: 18px;
  border-radius: 12px;
  transition: 0.2s ease;
}

.simple-card:hover {
  border-color: #3b82f6;
  transform: translateY(-2px);
}

.simple-card h3 {
  font-size: 14px;
  color: #93c5fd;
  margin-bottom: 10px;
  font-weight: 500;
}

/* big main number */
.big-number {
  font-size: 28px;
  font-weight: 600;
  color: white;
  margin-bottom: 12px;
}

/* rows */
.row {
  display: flex;
  flex-direction:column;
  justify-content: space-between;
  padding: 6px 0;
  font-size: 16px;
  color: #94a3b8;
}

.row b {
  color: #e2e8f0;
  font-weight: 600;
  font-size:15px;
}

.roww{
display:flex;
justify-content:space-evenly;;
align-items:center;

}




    `}</style>
    </div>
  );
};

export default Dashboard;
