// import { useEffect, useState } from "react";
// import apiClient from "../api/apiClient";
// import { toast } from "react-toastify";

// const DEFAULT_AVATAR = "https://cdn-icons-png.flaticon.com/512/149/149071.png";

// const Profile = () => {
//   const [user, setUser] = useState(null);
//   const [edit, setEdit] = useState({});
//   const [showModal, setShowModal] = useState(false);

//   // FETCH PROFILE
//   const fetchProfile = async () => {
//     try {
//       const res = await apiClient.get("/auth/profile");
//       setUser(res.data.data);
//       setEdit(res.data.data);
//     } catch {
//       toast.error("Failed to load profile");
//     }
//   };

//   // UPDATE PROFILE
//   const updateProfile = async () => {
//     try {
//       await apiClient.put("/auth/profile/update-profile", edit);
//       toast.success("Profile updated");
//       setShowModal(false);
//       fetchProfile();
//     } catch {
//       toast.error("Update failed");
//     }
//   };

//   const handleImageUpload = async (file) => {
//      if (!file) {
//     toast.error("Please select an image");
//     return;
//   }
//     console.log("FILE SELECTED............:", file);
//     const formData = new FormData();
//     formData.append("image", file);
//     for (let pair of formData.entries()) {
//   console.log("image...",pair[0], pair[1]);
// }
//     try {
//       const res = await apiClient.post("/auth/profile/upload-profile", formData);
      
//       // update instantly in UI
//       setUser((prev) => ({
//         ...prev,
//         profilePic: res.data.data,
//       }));

//       setEdit((prev) => ({
//       ...prev,
//       profilePic: res.data.data,
//     }));

//     console.log(res.data.data)

//       toast.success("Profile picture updated");
//     } catch {
//       toast.error("Upload failed");
//     }
//   };

//   useEffect(() => {
//     fetchProfile();
//   }, []);

//   if (!user) return <div className="loader">Loading...</div>;

//   return (
//     <div className="profile-page">
//       <div className="profile-container">
//         {/* LEFT CARD */}
//         <div className="profile-card">
//           <label className="avatar-upload">
//             <img
//               src={user.profilePic?.url || DEFAULT_AVATAR}
//               className="avatar"
//               alt="profile"
//             />

//             <input
//               type="file"
//               hidden
//               onChange={(e) => handleImageUpload(e.target.files[0])}
//             />
//           </label>

//           <h3>{user.userName}</h3>
//           <p>{user.email}</p>

//           <button className="edit-btn small" onClick={() => setShowModal(true)}>
//             Edit Profile
//           </button>
//         </div>

//         {/* RIGHT DETAILS */}
//         <div className="profile-details">
//           <h2>Account Details</h2>

//           <div className="info-row">
//             <span>Phone</span>
//             <p>{user.phone || "Not added"}</p>
//           </div>

//           <div className="info-row">
//             <span>Course</span>
//             <p>{user.course || "Not added"}</p>
//           </div>

//           <div className="info-row">
//             <span>Department</span>
//             <p>{user.department || "Not added"}</p>
//           </div>
//         </div>
//       </div>

//       {/* 🔥 EDIT MODAL */}
//       {showModal && (
//         <div className="modal">
//           <div className="modal-box">
//             <h3>Edit Profile</h3>

//             <input
//               value={edit.userName || ""}
//               onChange={(e) => setEdit({ ...edit, userName: e.target.value })}
//               placeholder="Name"
//             />

//             <input
//               value={edit.email || ""}
//               onChange={(e) => setEdit({ ...edit, email: e.target.value })}
//               placeholder="Email"
//             />

//             <input
//               value={edit.phone || ""}
//               onChange={(e) => setEdit({ ...edit, phone: e.target.value })}
//               placeholder="Phone"
//             />

//             <input
//               value={edit.course || ""}
//               onChange={(e) => setEdit({ ...edit, course: e.target.value })}
//               placeholder="Course"
//             />

//             <input
//               value={edit.department || ""}
//               onChange={(e) => setEdit({ ...edit, department: e.target.value })}
//               placeholder="Department"
//             />

//             <div className="modal-actions">
//               <button onClick={updateProfile}>Save</button>
//               <button onClick={() => setShowModal(false)}>Cancel</button>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* 🎨 STYLES */}
//       <style>{`
//         .profile-page {
//           min-height: 100vh;
//           padding: 25px;
//           color: white;
//         }

//         .profile-container {
//           display: grid;
//           grid-template-columns: 260px 1fr;
//           gap: 20px;
//         }

//         /* LEFT */
//         .profile-card {
//           background: #1e293b;
//           border-radius: 12px;
//           padding: 20px;
//           text-align: center;
//         }

//         .avatar {
//           width: 90px;
//           height: 90px;
//           border-radius: 50%;
//           margin-bottom: 10px;
//           border: 2px solid #334155;
//         }

//         .profile-card p {
//           color: #94a3b8;
//           font-size: 14px;
//           margin-bottom: 15px;
//         }

//         /* RIGHT */
//         .profile-details {
//           background: #1e293b;
//           padding: 20px;
//           border-radius: 12px;
//         }

//         .profile-details h2 {
//           margin-bottom: 15px;
//         }

//         .info-row {
//           display: flex;
//           justify-content: space-between;
//           padding: 12px 0;
//           border-bottom: 1px solid #334155;
//         }

//         .info-row span {
//           color: #94a3b8;
//         }

//         /* BUTTON */
//         .edit-btn {
//           margin-top: 10px;
//           padding: 8px 16px;
//           border-radius: 6px;
//           border: none;
//           background: #3b82f6;
//           color: white;
//           cursor: pointer;
//         }

//         .edit-btn.small {
//           width: 100%;
//         }

//         /* MODAL */
//         .modal {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: rgba(0,0,0,0.6);
//           display: flex;
//           justify-content: center;
//           align-items: center;
//         }

//         .modal-box {
//           background: #1e293b;
//           padding: 20px;
//           border-radius: 12px;
//           width: 320px;
//         }

//         .modal-box input {
//           width: 100%;
//           margin-bottom: 10px;
//           padding: 8px;
//           border-radius: 6px;
//           border: none;
//           background: #020617;
//           color: white;
//         }

//         .modal-actions {
//           display: flex;
//           gap: 10px;
//         }

//         .modal-actions button:first-child {
//           background: #22c55e;
//           flex: 1;
//           border: none;
//           padding: 8px;
//           border-radius: 6px;
//         }

//         .modal-actions button:last-child {
//           background: #ef4444;
//           flex: 1;
//           border: none;
//           padding: 8px;
//           border-radius: 6px;
//         }

//         .loader {
//           text-align: center;
//           margin-top: 100px;
//         }

//         .avatar-upload {
//   position: relative;
//   display: inline-block;
//   cursor: pointer;
// }

// .avatar-upload::after {
//   content: "Change";
//   position: absolute;
//   bottom: 0;
//   left: 0;
//   right: 0;
//   background: rgba(0,0,0,0.6);
//   color: white;
//   font-size: 12px;
//   text-align: center;
//   padding: 3px;
//   border-radius: 0 0 50% 50%;
//   opacity: 0;
//   transition: 0.3s;
// }

// .avatar-upload:hover::after {
//   opacity: 1;
// }
//   .avatar-upload:hover .avatar {
//   border: 2px solid #3b82f6;
// }

//       `}</style>
//     </div>
//   );
// };

// export default Profile;






/****************************************************************************/

import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import { toast } from "react-toastify";

const DEFAULT_AVATAR =
  "https://cdn-icons-png.flaticon.com/512/3135/3135715.png";

const Profile = () => {
  const [user, setUser] = useState(null);
  const [edit, setEdit] = useState({});
  const [showModal, setShowModal] = useState(false);

  // FETCH PROFILE
  const fetchProfile = async () => {
    try {
      const res = await apiClient.get("/auth/profile");
      setUser(res.data.data);
      setEdit(res.data.data);
    } catch {
      toast.error("Failed to Load Profile");      
    }
  };   

  // UPDATE PROFILE
  const updateProfile = async () => {
    try {
      await apiClient.put("/auth/profile/update-profile", edit);

      toast.success("Profile updated");
      setShowModal(false);

      fetchProfile();
    } catch {
      toast.error("Update failed");
    }
  };

  // PROFILE IMAGE
  const handleImageUpload = async (file) => {
    const formData = new FormData();
    formData.append("image", file);

    try {
      const res = await apiClient.post(
        "/auth/profile/upload-profile",
        formData
      );

      setUser((prev) => ({
        ...prev,
        profilePic: res.data,
      }));

      toast.success("Profile picture updated");
    } catch {
      toast.error("Upload failed");
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  if (!user) {
    return <div className="loader">Loading...</div>;
  }

  return (
    <div className="profile-page">
      {/* BACKGROUND */}
      <div className="bg-gradient"></div>

      <div className="profile-wrapper">

        {/* LEFT SIDEBAR */}
        <div className="profile-sidebar">

          <div className="profile-image-section">

            <label className="avatar-upload">
              <img
                src={user.profilePic?.url || DEFAULT_AVATAR}
                alt="profile"
                className="avatar"
              />

              <input
                type="file"
                hidden
                onChange={(e) =>
                  handleImageUpload(e.target.files[0])
                }
              />

              <div className="change-overlay">
                Change Photo
              </div>
            </label>

            <h2>{user.userName}</h2>

            <p>{user.email}</p>

            <span className="verified-badge">
              Verified Student
            </span>
          </div>

          {/* QUICK STATS */}
          <div className="stats-box">
            <div className="stat-item">
              <h3>12</h3>
              <span>Orders</span>
            </div>

            <div className="stat-item">
              <h3>5</h3>
              <span>Listings</span>
            </div>

            <div className="stat-item">
              <h3>8</h3>
              <span>Wishlist</span>
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="profile-content">

          {/* HEADER */}
          <div className="content-header">
            <div>
              <h1>My Profile</h1>
              <p>
                Manage your account information and student details
              </p>
            </div>

            <button
              className="edit-btn"
              onClick={() => setShowModal(true)}
            >
              Edit Profile
            </button>
          </div>

          {/* DETAILS GRID */}
          <div className="details-grid">

            <div className="detail-card">
              <span>Phone Number</span>
              <h3>{user.phone || "Not Added"}</h3>
            </div>

            <div className="detail-card">
              <span>Course</span>
              <h3>{user.course || "Not Added"}</h3>
            </div>

            <div className="detail-card">
              <span>Department</span>
              <h3>{user.department || "Not Added"}</h3>
            </div>

            <div className="detail-card">
              <span>College</span>
              <h3>
                {user.college?.collegeName || "CampusBridge"}
              </h3>
            </div>
          </div>

          {/* ACCOUNT SECTION */}
          <div className="account-card">
            <h2>Account Overview</h2>

            <div className="account-row">
              <span>Email Status</span>
              <p className="green">Verified</p>
            </div>

            <div className="account-row">
              <span>Marketplace Access</span>
              <p className="green">Active</p>
            </div>

            <div className="account-row">
              <span>Account Type</span>
              <p>Student Seller</p>
            </div>

            <div className="account-row">
              <span>Joined</span>
              <p>
                {new Date(user.createdAt).toDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* EDIT MODAL */}
      {showModal && (
        <div className="modal">
          <div className="modal-box">

            <div className="modal-header">
              <h2>Edit Profile</h2>

              <button
                onClick={() => setShowModal(false)}
                className="close-btn"
              >
                ✕
              </button>
            </div>

            <div className="form-group">
              <label>Username</label>

              <input
                value={edit.userName || ""}
                onChange={(e) =>
                  setEdit({
                    ...edit,
                    userName: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group">
              <label>Email</label>

              <input
                value={edit.email || ""}
                onChange={(e) =>
                  setEdit({
                    ...edit,
                    email: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group">
              <label>Phone</label>

              <input
                value={edit.phone || ""}
                onChange={(e) =>
                  setEdit({
                    ...edit,
                    phone: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group">
              <label>Course</label>

              <input
                value={edit.course || ""}
                onChange={(e) =>
                  setEdit({
                    ...edit,
                    course: e.target.value,
                  })
                }
              />
            </div>

            <div className="form-group">
              <label>Department</label>

              <input
                value={edit.department || ""}
                onChange={(e) =>
                  setEdit({
                    ...edit,
                    department: e.target.value,
                  })
                }
              />
            </div>

            <button
              className="save-btn"
              onClick={updateProfile}
            >
              Save Changes
            </button>
          </div>
        </div>
      )}

      <style>{`
        .profile-page {
          min-height: 100vh;
          background: #020617;
          padding: 30px;
          position: relative;
          overflow: hidden;
          color: white;
        }

        .bg-gradient {
          position: absolute;
          inset: 0;
          background:
            radial-gradient(circle at top left, #2563eb33, transparent 30%),
            radial-gradient(circle at bottom right, #0ea5e933, transparent 30%);
        }

        .profile-wrapper {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 25px;
        }

        /* SIDEBAR */
        .profile-sidebar {
          background: rgba(15, 23, 42, 0.8);
          border: 1px solid rgba(148,163,184,0.15);
          border-radius: 24px;
          padding: 25px;
          backdrop-filter: blur(10px);
        }

        .profile-image-section {
          text-align: center;
        }

        .avatar-upload {
          position: relative;
          display: inline-block;
          cursor: pointer;
        }

        .avatar {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid #2563eb;
        }

        .change-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: rgba(0,0,0,0.7);
          font-size: 12px;
          padding: 6px;
          border-radius: 0 0 60px 60px;
          opacity: 0;
          transition: 0.3s;
        }

        .avatar-upload:hover .change-overlay {
          opacity: 1;
        }

        .profile-image-section h2 {
          margin-top: 15px;
        }

        .profile-image-section p {
          color: #94a3b8;
          font-size: 14px;
        }

        .verified-badge {
          display: inline-block;
          margin-top: 12px;
          background: #16a34a22;
          color: #4ade80;
          padding: 6px 14px;
          border-radius: 999px;
          font-size: 13px;
        }

        /* STATS */
        .stats-box {
          margin-top: 30px;
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 10px;
        }

        .stat-item {
          background: #0f172a;
          border-radius: 14px;
          padding: 14px;
          text-align: center;
        }

        .stat-item h3 {
          color: #3b82f6;
        }

        .stat-item span {
          font-size: 12px;
          color: #94a3b8;
        }

        /* CONTENT */
        .profile-content {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .content-header {
          background: rgba(15,23,42,0.8);
          border-radius: 24px;
          padding: 25px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .content-header p {
          color: #94a3b8;
          margin-top: 5px;
        }

        .edit-btn {
          padding: 12px 18px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg,#2563eb,#3b82f6);
          color: white;
          cursor: pointer;
          font-weight: 600;
        }

        /* DETAILS */
        .details-grid {
          display: grid;
          grid-template-columns: repeat(2,1fr);
          gap: 20px;
        }

        .detail-card {
          background: rgba(15,23,42,0.8);
          padding: 22px;
          border-radius: 20px;
          border: 1px solid rgba(148,163,184,0.1);
        }

        .detail-card span {
          color: #94a3b8;
          font-size: 13px;
        }

        .detail-card h3 {
          margin-top: 8px;
        }

        /* ACCOUNT */
        .account-card {
          background: rgba(15,23,42,0.8);
          border-radius: 24px;
          padding: 25px;
        }

        .account-card h2 {
          margin-bottom: 20px;
        }

        .account-row {
          display: flex;
          justify-content: space-between;
          padding: 15px 0;
          border-bottom: 1px solid #1e293b;
        }

        .green {
          color: #4ade80;
        }

        /* MODAL */
        .modal {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.7);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 999;
        }

        .modal-box {
          width: 400px;
          background: #0f172a;
          border-radius: 24px;
          padding: 25px;
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .close-btn {
          background: transparent;
          border: none;
          color: white;
          cursor: pointer;
          font-size: 18px;
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-group label {
          display: block;
          margin-bottom: 6px;
          color: #94a3b8;
          font-size: 14px;
        }

        .form-group input {
          width: 100%;
          padding: 12px;
          border-radius: 12px;
          border: 1px solid #1e293b;
          background: #020617;
          color: white;
        }

        .save-btn {
          width: 100%;
          margin-top: 10px;
          padding: 12px;
          border: none;
          border-radius: 12px;
          background: linear-gradient(135deg,#2563eb,#3b82f6);
          color: white;
          font-weight: 600;
          cursor: pointer;
        }

        .loader {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          color: white;
        }

        @media(max-width: 900px){
          .profile-wrapper{
            grid-template-columns: 1fr;
          }

          .details-grid{
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default Profile;