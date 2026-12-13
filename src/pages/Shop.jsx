import { useState } from "react";
import { useProductsContext } from "../ProductsContext";
import ProductCard from "../components/ProductCard";

export default function Shop() {
  const { products, loading, error } = useProductsContext();
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState([]);

  const origins = [...new Set(products.map((p) => p.origin))];
  
  // Calculated on each render, so it stays in step with products
  const visible = products.filter(
    (p) =>
      p.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (selected.length === 0 || selected.includes(p.origin))
  );

  const toggle = (origin) =>
    setSelected((s) => (s.includes(origin) ? s.filter((o) => o !== origin) : [...s, origin]));

  return (
    <div className="shop">
      <aside>
        <input type="search" aria-label="Search" placeholder="Search"
          value={query} onChange={(e) => setQuery(e.target.value)} />
        {origins.map((origin) => (
          <label key={origin}>
            <input type="checkbox" checked={selected.includes(origin)} onChange={() => toggle(origin)} />
            {origin}
          </label>
        ))}
      </aside>
      <main className="grid">
        {loading && <p>Loading...</p>}
        {error && <p role="alert">{error}</p>}
        {!loading && !error && visible.length === 0 && <p>No coffee matches your search.</p>}
        {visible.map((p) => <ProductCard key={p.id} product={p} />)}
      </main>
    </div>
  );
}