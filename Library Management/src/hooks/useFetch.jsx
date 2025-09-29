import { useState, useEffect } from "react";
import api from "../api/axiosConfig";

const useFetch = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true; 

    const fetchData = async () => {
      try {
        const res = await api.get(url);
        if (isMounted) {
          setData(Array.isArray(res.data) ? res.data : []);
        }
      } catch (err) {
        console.error("Fetch error:", err);
        if (isMounted) setData([]);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, [url]);

  return { data, loading };
};

export default useFetch;
