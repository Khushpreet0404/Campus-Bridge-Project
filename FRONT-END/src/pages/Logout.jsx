import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { useEffect } from "react";

const Logout = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    const loggingOut = async () => {
      try {
        await logout();
        navigate("/");
      } catch (err) {
        console.log(err.message);
      }
    };
    loggingOut();
  }, []);

  return <>Logging Out...</>;
};

export default Logout;
