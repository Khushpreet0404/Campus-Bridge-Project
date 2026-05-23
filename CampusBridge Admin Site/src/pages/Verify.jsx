
import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";

const VerifyStudents = () => {
  const [college, setCollege] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const collegeRes = await apiClient.get("auth/admin/getmy-college");
      setCollege(collegeRes.data.data);

      const usersRes = await apiClient.get("/auth/admin/get-users");
      console.log(usersRes)

      const pending = usersRes.data.data.filter(
        (u) => u.isVerified === false
      );

      setStudents(pending);
    } catch (err) {
      if (err.response?.status !== 404) {
        toast.error("Error loading data");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleVerify = async (id) => {
    try {
      await apiClient.post(`/auth/admin/verify-user/${id}`);
      toast.success("User verified");

      setStudents((prev) => prev.filter((u) => u._id !== id));
    } catch {
      toast.error("Verification failed");
    }
  };

  if (loading) return <h2 className="center">Loading...</h2>;

  if (!college) {
    return <h2 className="center">Please add your college first</h2>;
  }

  return (
    <div className="page">
      <h2>Verify Students</h2>

      <div className="list">
        {students.map((u) => (
          <div className="row" key={u._id}>

            {/* USER */}
            <div className="user">
              <img
                src={u.profilePic?.url || "https://cdn-icons-png.flaticon.com/256/11753/11753627.png"}
                alt="profile"
              />
              <div>
                <h4>{u.userName}</h4>
                <p>{u.email}</p>
              </div>
            </div>

            {/* ID */}
            <div>
              {u.idCard?.url ? (
                <a href={u.idCard.url} target="_blank" rel="noreferrer">
                  <button className="view-btn">View ID</button>
                </a>
              ) : (
                <span className="no-id">Not Available</span>
              )}
            </div>

            {/* ACTION */}
            <button onClick={() => handleVerify(u._id)} className="verify-btn">
              Verify
            </button>

          </div>
        ))}
      </div>

      <style>{`
        .page {
          padding: 25px;
          background: #0f172a;
          min-height: 100vh;
          color: white;
        }

        .center {
          text-align: center;
          margin-top: 50px;
        }

        .list {
          margin-top: 20px;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .row {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          align-items: center;
          padding: 12px 16px;
          background: #1e293b;
          border-radius: 10px;
        }

        .user {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .user img {
          width: 40px;
          height: 40px;
          border-radius: 50%;
        }

        .view-btn {
          padding: 6px 10px;
          border-radius: 6px;
          border: none;
          background: #3b82f6;
          color: white;
          cursor: pointer;
        }

        .verify-btn {
          padding: 6px 10px;
          border-radius: 6px;
          border: none;
          background: #22c55e;
          color: white;
          cursor: pointer;
        }

        .no-id {
          color: #94a3b8;
          font-size: 13px;
        }
      `}</style>
    </div>
  );
};

export default VerifyStudents;

