import React, { useState } from "react";
import { Link } from "react-router-dom";
import apiClient from "../api/apiClient";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import {useAuth} from "../context/AuthContext"

import { toast } from "react-toastify";

const SignIn = () => {
  const [formData, setFormdata] = useState({
    email: "",
    password: "",
  });

  const {login} = useAuth()

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormdata({
      ...formData,
      [name]: value,
    });
  };

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    // if (formData.email.trim() === "" || formData.password.trim() === "") {
    //   return;
    // }

    try {
      const payload = await login( {
        email: formData.email,
        password: formData.password,
      });
      console.log("success", payload);
      toast.success(payload.message, {
        style: {
          background: "#0f172a", // dark bg
          color: "#e0f2fe", // light text
          border: "1px solid #3b82f6",
        },
      });
      console.log("login success");
      navigate("/products");
    } catch (err) {
      console.log("error", err);
      toast.error(err.response?.data?.message, {
        style: {
          background: "#0f172a", // dark bg
          color: "#e0f2fe", // light text
          border: "1px solid #3b82f6",
        },
      });
    }
    console.log(formData);

    setFormdata({
      email: "",
      password: "",
    });
    console.log(formData);
  };
  return (
    <>
      <div className="container">
        <div className="overlay"></div>

        <form onSubmit={handleSubmit} className="form-card">
          <h1 className="title">Welcome Back</h1>
          <p className="subtitle">Login to CampusBridge</p>

          <input
            className="input"
            type="email"
            placeholder="Enter your Email"
            onChange={handleChange}
            value={formData.email}
            name="email"
          />

          <div className="password-box">
            <input
              className="input"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your Password"
              onChange={handleChange}
              value={formData.password}
              name="password"
            />

            <span
              className="eye"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </span>
          </div>

          <button className="btn">Sign In</button>

          <span className="login-text">
            New User?{" "}
            <Link to="/register" className="link">
              Create an account
            </Link>
          </span>
        </form>
      </div>

      {/* 🔥 SAME THEME CSS */}
      <style>{`
      .container {
        height: 100vh;
        background: url("https://images.unsplash.com/photo-1498050108023-c5249f4df085")
          no-repeat center center/cover;
        display: flex;
        justify-content: center;
        align-items: center;
        position: relative;
        font-family: 'Segoe UI', sans-serif;
      }

      .overlay {
        position: absolute;
        width: 100%;
        height: 100%;
        background: linear-gradient(
          135deg,
          rgba(10, 25, 60, 0.9),
          rgba(30, 58, 138, 0.85)
        );
      }

      .form-card {
        position: relative;
        background: rgba(15, 23, 42, 0.85);
        padding: 40px;
        border-radius: 12px;
        width: 340px;
        display: flex;
        flex-direction: column;
        gap: 18px;
        z-index: 2;
        backdrop-filter: blur(10px);
        box-shadow: 0 10px 40px rgba(0,0,0,0.4);
      }

      .title {
        color: #e0f2fe;
        font-size: 28px;
        font-weight: bold;
        text-align: left;
      }

      .subtitle {
        color: #93c5fd;
        font-size: 14px;
        margin-bottom: 10px;
        text-align: left;
      }

      .input {
        padding: 14px;
        border-radius: 6px;
        border: 1px solid rgba(147,197,253,0.3);
        outline: none;
        background: rgba(30, 41, 59, 0.7);
        color: white;
        font-size: 14px;
        transition: 0.2s;
      }

      .input::placeholder {
        color: #94a3b8;
      }

      .input:focus {
        border-color: #60a5fa;
        box-shadow: 0 0 0 2px rgba(96,165,250,0.3);
        background: rgba(30, 41, 59, 1);
      }

      .btn {
        padding: 14px;
        background: linear-gradient(135deg, #3b82f6, #2563eb);
        color: white;
        border: none;
        border-radius: 6px;
        font-weight: 600;
        cursor: pointer;
        transition: 0.3s;
      }

      .btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 20px rgba(59,130,246,0.4);
      }

      .login-text {
        color: #94a3b8;
        font-size: 13px;
      }

      .link {
        color: #60a5fa;
        text-decoration: none;
        font-weight: 500;
      }

      .link:hover {
        text-decoration: underline;
      }

      /* PASSWORD CONTAINER */
.password-box {
  position: relative;
  display: flex;
  align-items: center;
}

/* INPUT FULL WIDTH */
.password-box .input {
  width: 100%;
  padding-right: 40px; /* space for icon */
}

/* EYE ICON */
.eye {
  position: absolute;
  right: 12px;
  cursor: pointer;
  font-size: 16px;
  color: #93c5fd;
  transition: 0.2s;
}

.eye:hover {
  color: #60a5fa;
}
    `}</style>
    </>
  );
};

export default SignIn;
