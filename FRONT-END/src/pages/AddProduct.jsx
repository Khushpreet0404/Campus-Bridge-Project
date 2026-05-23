import { useState, useRef, useEffect } from "react";
import apiClient from "../api/apiClient";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import UpgradeModal from "./UpgradeModal";

const AddProducts = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    quantity: "",
    category: "",
    images: [],
  });
  const [showUpgrade, setShowUpgrade] = useState(false);

  const [categories, setCategories] = useState([]);
  const [preview, setPreview] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);

  const fileRef = useRef(null);

  useEffect(() => {
    const getCategories = async () => {
      const res = await apiClient.get("/addProduct/get-category");
      setCategories(res.data.data);
    };
    getCategories();
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "images") {
      const fileArray = Array.from(files);

      setFormData({
        ...formData,
        images: fileArray,
      });

      const previewUrls = fileArray.map((file) => URL.createObjectURL(file));

      setPreview(previewUrls);

      // set first image as default
      setSelectedImage(previewUrls[0]);
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.title ||
      !formData.price ||
      !formData.category ||
      !formData.quantity ||
      !formData.description ||
      formData.images.length === 0
    ) {
      return toast.error("All fields are required");
    }

    const data = new FormData();

    Object.keys(formData).forEach((key) => {
      if (key === "images") {
        formData.images.forEach((img) => data.append("images", img));
      } else {
        data.append(key, formData[key]);
      }
    });

    try {
      await apiClient.post("/products/create", data, {
        withCredentials: true,
      });

      toast.success("Product added!");
      navigate("/products");
    } catch (err) {
      if (err.response?.status === 403) {
        setShowUpgrade(true);
      }

      toast.error(err.response?.data?.message);
    }
  };

  const removeImages = () => {
    setFormData({ ...formData, images: [] });
    setPreview([]);
    setSelectedImage(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="card">
        {/* LEFT SIDE */}
        <div className="left">
          <h2>Add New Product</h2>

          <input
            name="title"
            placeholder="Product Name"
            className="input"
            value={formData.title}
            onChange={handleChange}
          />

          <textarea
            name="description"
            placeholder="Description"
            className="input"
            value={formData.description}
            onChange={handleChange}
          />

          <div className="row">
            <input
              type="number"
              name="price"
              placeholder="Price"
              className="input"
              min="0"
              value={formData.price}
              onChange={handleChange}
            />

            <input
              type="number"
              name="quantity"
              placeholder="Stock"
              min="0"
              className="input"
              value={formData.quantity}
              onChange={handleChange}
            />
          </div>

          <select
            name="category"
            className="input"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="">Select Category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <button className="btn">Add Product</button>
        </div>

        {/* RIGHT SIDE */}
        <div className="right">
          <h3>Upload Images</h3>

          <div className="image-box" onClick={() => fileRef.current.click()}>
            {selectedImage ? (
              <img src={selectedImage} className="main-img" />
            ) : (
              <span>Click to Upload Images</span>
            )}

            <input
              ref={fileRef}
              type="file"
              name="images"
              multiple
              accept="image/*"
              onChange={handleChange}
              hidden
            />
          </div>

          {preview.length > 0 && (
            <div className="preview-row">
              {preview.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className={`thumb ${selectedImage === img ? "active" : ""}`}
                  onClick={() => setSelectedImage(img)}
                />
              ))}
            </div>
          )}

          {preview.length > 0 && (
            <button type="button" className="remove-btn" onClick={removeImages}>
              Remove Images
            </button>
          )}
        </div>
      </form>

      {showUpgrade && <UpgradeModal onClose={() => setShowUpgrade(false)} />}

      <style>{`
      .container {
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        background: #0f172a;
        padding: 20px;
      }

      .card {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 30px;
        width: 900px;
        background: rgba(15, 23, 42, 0.95);
        padding: 30px;
        border-radius: 14px;
        box-shadow: 0 20px 50px rgba(0,0,0,0.5);
      }

      .left, .right {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }

      h2, h3 {
        color: #e0f2fe;
      }

      .input {
        padding: 12px;
        border-radius: 6px;
        background: #1e293b;
        border: none;
        color: white;
      }

      .row {
        display: flex;
        gap: 10px;
      }

      .btn {
        background: linear-gradient(135deg, #3b82f6, #2563eb);
        padding: 12px;
        border: none;
        color: white;
        border-radius: 6px;
        cursor: pointer;
      }

      .image-box {
        height: 240px;
        border: 2px dashed #60a5fa;
        display: flex;
        justify-content: center;
        align-items: center;
        border-radius: 10px;
        cursor: pointer;
        overflow: hidden;
        color: #93c5fd;
      }

      .main-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }

      .preview-row {
        display: flex;
        gap: 10px;
        flex-wrap: wrap;
      }

      .thumb {
        width: 60px;
        height: 60px;
        object-fit: cover;
        border-radius: 6px;
        cursor: pointer;
        opacity: 0.6;
        transition: 0.2s;
      }

      .thumb:hover {
        opacity: 1;
      }

      .thumb.active {
        border: 2px solid #3b82f6;
        opacity: 1;
      }

      .remove-btn {
        border: 1px solid red;
        color: red;
        background: transparent;
        padding: 8px;
        border-radius: 6px;
        cursor: pointer;
      }
      `}</style>
    </div>
  );
};

export default AddProducts;
