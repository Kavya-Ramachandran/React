import { useState, useEffect } from "react";

export const useFetch = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    fetch(url)
      .then((res) => res.json())
      .then((json) => {
        if (isMounted) setData(json);
        setLoading(false);
      })
      .catch(() => setLoading(false));

    return () => {
      isMounted = false;
    };
  }, [url]);

  return { data, loading };
};
