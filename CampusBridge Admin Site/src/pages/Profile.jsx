
import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";

const Profile = () => {
  const [admin, setAdmin] = useState(null);
  const [stats, setStats] = useState({
    verified: 0,
    pending: 0,
  });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      // 👤 get admin info
      const userRes = await apiClient.get("/auth/get-user");
      setAdmin(userRes.data);

      // 📊 get stats
      const statsRes = await apiClient.get("/auth/admin/stats");
      setStats(statsRes.data);

    } catch (err) {
      console.log(err);
      // toast.error("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) return <h2 className="center">Loading...</h2>;

  return (
    <div className="page">

      <div className="card">

        {/* 👤 PROFILE */}
        <div className="profile">

          <div>
            <h2>{admin?.userName}</h2>
            <p>{admin?.email}</p>
          </div>
        </div>

        {/* 📊 STATS */}
        <div className="stats">

          <div className="box">
            <h3>{stats.verified}</h3>
            <p>Students Verified</p>
          </div>

          <div className="box">
            <h3>{stats.pending}</h3>
            <p>Pending Verification</p>
          </div>

           <div className="box">
            <h3>{stats.verified + stats.pending}</h3>
            <p>Total Students</p>
          </div>

        </div>

      </div>

      <style>{`
        .page {
          background: #0f172a;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          color: white;
        }

        .card {
          background: #1e293b;
          padding: 30px;
          border-radius: 16px;
          width: 550px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.5);
        }

        .profile {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
        }


        .profile p {
          color: #94a3b8;
          font-size: 14px;
        }

        .stats {
          display: flex;
          gap: 15px;
        }

        .box {
          flex: 1;
          background: #0f172a;
          padding: 18px;
          border-radius: 12px;
          text-align: center;
        }

        .box h3 {
          font-size: 22px;
          margin-bottom: 6px;
        }

        .box p {
          font-size: 13px;
          color: #94a3b8;
        }

        .center {
          text-align: center;
          margin-top: 50px;
        }
      `}</style>
    </div>
  );
};

export default Profile;

