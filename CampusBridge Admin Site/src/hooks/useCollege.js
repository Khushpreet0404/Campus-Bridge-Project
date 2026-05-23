// hooks/useCollege.js
import { useEffect, useState } from "react";
import apiClient from "../api/apiClient";

const useCollege = () => {
  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCollege = async () => {
      try {
        const res = await apiClient.get("/college/my-college");
        setCollege(res.data.data);
      } catch (err) {
        setCollege(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCollege();
  }, []);

  return { college, loading };
};

export default useCollege;