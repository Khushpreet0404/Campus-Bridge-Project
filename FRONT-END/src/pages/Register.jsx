import { useEffect, useRef, useState } from "react";
import { Form, Link } from "react-router-dom";
import apiClient from "../api/apiClient";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormdata] = useState({
    name: "",
    email: "",
    password: "",
    college: "",
    idCard: null,
  });

  const fileInputRef = useRef(null);

  const [college, setCollege] = useState([]);

  const [showPassword, setShowPassword] = useState(false);

  const [preview, setPreview] = useState(null); // preview

  useEffect(() => {
    const getColleges = async () => {
      try {
        const res = await apiClient.get("/college/get-colleges");
        setCollege(res.data.data);
      } catch (err) {
        console.log(err);
      }
    };
    getColleges();
  }, []);

  // console.log(college);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "idCard") {
      const file = files[0];

      setFormdata({
        ...formData,
        idCard: file,
      });
      setPreview(URL.createObjectURL(file)); //preview
    } else
      setFormdata({
        ...formData,
        [name]: value,
      });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // console.log(formData);

    // if (
    //   formData.name.trim() === "" ||
    //   formData.email.trim() === "" ||
    //   formData.password.trim() === ""
    // ) {
    //   return;
    // }

    if(!formData.college || formData.idCard===null){
      toast.error("All fields are required", {
        style: {
          background: "#0f172a", // dark bg
          color: "#e0f2fe", // light text
          border: "1px solid #3b82f6",
        },
      });
      return
    }

    const data = new FormData();

    data.append("userName", formData.name);
    data.append("email", formData.email);
    data.append("password", formData.password);
    data.append("college", formData.college);

    if (formData.idCard) {
      data.append("idCard", formData.idCard);
    }

    try {
      console.log("Start....")
      const payload = await apiClient.post("/auth/signup", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      // if (formData.college) {
      //   payload.college = formData.college;
      // }
      console.log("success", payload.data);
      toast.success(payload.data.message, {
        style: {
          background: "#0f172a", // dark bg
          color: "#e0f2fe", // light text
          border: "1px solid #3b82f6",
        },
      });
      navigate("/signin");
    } catch (err) {
      console.log("error", err.response?.data);
      console.log(err)
      toast.error(err.response?.data?.message, {
        style: {
          background: "#0f172a", // dark bg
          color: "#e0f2fe", // light text
          border: "1px solid #3b82f6",
        },
      });
    }

    setFormdata({
      name: "",
      email: "",
      password: "",
      college: "",
      idCard: null,
    });
    // console.log(formData);
  };

  const handleRemoveImage = () => {
    setFormdata({
      formData,
      idCard: null,
    });
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <>
      <div className="container">
        <div className="overlay"></div>

        <form onSubmit={handleSubmit} className="form-card">
          <h1 className="title">Create Account</h1>
          <p className="subtitle">Join CampusBridge</p>

          <input
            className="input"
            type="text"
            placeholder="Enter your Name"
            onChange={handleChange}
            value={formData.name}
            name="name"
          />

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

          <select
            name="college"
            className="input select"
            value={formData.college}
            onChange={handleChange}
          >
            <option value="">Select College</option>

            {college.map((item) => (
              <option key={item._id} value={item._id}>
                {item.collegeName}
              </option>
            ))}
          </select>

          <div className="image-upload">
            <label className="upload-box">
              {preview ? (
                <img src={preview} alt="preview" className="preview-img" />
              ) : (
                <span className="upload-text">Upload ID Card</span>
              )}

              <input
                ref={fileInputRef}
                type="file"
                name="idCard"
                accept="image/*"
                onChange={handleChange}
                hidden
              />
            </label>

            {formData.idCard && (
              <button
                type="button"
                className="remove-btn"
                onClick={handleRemoveImage}
              >
                Remove
              </button>
            )}
          </div>

          <button className="btn">
            Sign Up
            {/* <Link to="/signIn">Sign Up</Link> */}
          </button>

          <span className="login-text">
            Already have an account?{" "}
            <Link to="/signIn" className="link">
              Sign In
            </Link>
          </span>
        </form>
      </div>

      <style>
        {`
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

      /* DARK BLUE OVERLAY */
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

      /* CARD */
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

      /* INPUTS */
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

      /* BUTTON */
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

      /* LOGIN TEXT */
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

      /* LABEL */
.label {
  color: #93c5fd;
  font-size: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
}

/* SELECT DROPDOWN */
.select {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;

  background: rgba(30, 41, 59, 0.7);
  color: white;
  cursor: pointer;
}

/* Dropdown arrow (custom) */
.select {
  background-image: url("data:image/svg+xml;utf8,<svg fill='%2393c5fd' height='20' viewBox='0 0 24 24' width='20' xmlns='http://www.w3.org/2000/svg'><path d='M7 10l5 5 5-5z'/></svg>");
  background-repeat: no-repeat;
  background-position: right 10px center;
  background-size: 16px;
}

/* OPTION STYLE (important) */
select option {
  background: #1e293b;
  color: white;
}

/* HOVER + FOCUS */
.select:hover {
  border-color: #60a5fa;
}

.select:focus {
  border-color: #60a5fa;
  box-shadow: 0 0 0 2px rgba(96,165,250,0.3);
}

/* PASSWORD CONTAINER */
.password-box, .image-box {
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



.image-upload {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.upload-box {
  height: 100px;
  border: 2px dashed rgba(147,197,253,0.4);
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: 0.3s;
  background: rgba(30, 41, 59, 0.6);
  overflow: hidden;
}

.upload-box:hover {
  border-color: #60a5fa;
  background: rgba(30, 41, 59, 0.9);
}

.upload-text {
  color: #93c5fd;
  font-size: 14px;
}

.preview-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.remove-btn {
  padding: 8px;
  background: transparent;
  border: 1px solid #ef4444;
  color: #ef4444;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

.remove-btn:hover {
  background: #ef4444;
  color: white;
}

    `}
      </style>
    </>
  );
};

export default Register;
