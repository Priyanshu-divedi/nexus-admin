import { useCallback, useEffect, useState } from "react";
import { api } from "../services/api";

// Loads a list from the backend, e.g. useList("/api/users", "users")
export default function useList(path, key) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await api.get(path);
      setItems(data[key]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [path, key]);

  useEffect(() => {
    load();
  }, [load]);

  return { items, setItems, loading, error, reload: load };
}
