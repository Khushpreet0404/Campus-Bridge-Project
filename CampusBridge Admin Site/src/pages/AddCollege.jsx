import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";

const AddCollege = () => {
  const [college, setCollege] = useState(null); // existing college
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    collegeName: "",
    address: "",
  });

  // 🔥 Check if admin already has a college
  const fetchCollege = async () => {
    try {
      const res = await apiClient.get("auth/admin/getmy-college");
      console.log(res.data.data)
      setCollege(res.data.data); // if exists
    } catch (err) {
      // ❗ If 404 → no college exists → show form
      if (err.response?.status !== 404) {
        console.log(err);
        toast.error("Something went wrong");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCollege();
  }, []);

  // 📝 Handle form
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await apiClient.post("/college/admin", form);
      toast.success("College created successfully");

      setCollege(res.data.data); // immediately show details
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.message || "Error creating college");
    }
  };

  // ⏳ Loading state
  if (loading) {
    return <h2 style={{ color: "white" }}>Loading...</h2>;
  }

  return (
    <div className="page">
      <div className="container">

        {/* ✅ IF COLLEGE EXISTS */}
        {college ? (
          <div className="college-box">
            <h2>Your College</h2>

            <div className="info">
              <p><strong>Name:</strong> {college.collegeName}</p>
              <p><strong>Address:</strong> {college.address}</p>
            </div>

            <div className="note">
              You have already created a college. You cannot create another.
            </div>
          </div>
        ) : (

          /* ❌ IF NO COLLEGE → SHOW FORM */
          <form className="form" onSubmit={handleSubmit}>
            <h2>Add College</h2>

            <input
              type="text"
              name="collegeName"
              placeholder="College Name"
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="address"
              placeholder="College Address"
              onChange={handleChange}
              required
            />

            <button type="submit">Create College</button>
          </form>
        )}
      </div>

      {/* 🎨 STYLES */}
      <style>{`
        .page {
          background: #0f172a;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          color: white;
        }

        .container {
          width: 400px;
          background: #1e293b;
          padding: 30px;
          border-radius: 14px;
          box-shadow: 0 15px 40px rgba(0,0,0,0.5);
        }

        h2 {
          margin-bottom: 20px;
        }

        /* FORM */
        .form {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .form input {
          padding: 12px;
          border-radius: 8px;
          border: 1px solid #334155;
          background: #0f172a;
          color: white;
        }

        .form button {
          padding: 12px;
          border-radius: 8px;
          border: none;
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          color: white;
          cursor: pointer;
          transition: 0.3s;
        }

        .form button:hover {
          transform: scale(1.05);
        }

        /* COLLEGE VIEW */
        .college-box {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .info p {
          font-size: 14px;
          color: #cbd5f5;
        }

        .note {
          margin-top: 10px;
          padding: 10px;
          background: rgba(59,130,246,0.1);
          border: 1px solid #3b82f6;
          border-radius: 8px;
          font-size: 13px;
          color: #93c5fd;
        }
      `}</style>
    </div>
  );
};

export default AddCollege;