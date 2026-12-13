import { useEffect, useState } from "react";
import { request } from "../api";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    request("/coffee")
      .then(setProducts)
      .catch(() => setError("Could not load products. Is the server running?"))
      .finally(() => setLoading(false));
  }, []);

  async function addProduct(data) {
    const created = await request("/coffee", "POST", data);
    setProducts((list) => [...list, created]);
    return created;
  }
  async function updateProduct(id, data) {
    const updated = await request(`/coffee/${id}`, "PATCH", data);
    setProducts((list) => list.map((p) => (p.id === id ? updated : p)));
  }
  async function deleteProduct(id) {
    await request(`/coffee/${id}`, "DELETE");
    setProducts((list) => list.filter((p) => p.id !== id));
  }

  return { products, loading, error, addProduct, updateProduct, deleteProduct };
}