import { useState, useEffect } from "react";

export default function useApi(url) {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(r => r.json())
      .then(json => setData(json));
  }, [url]);

  return data;
}
