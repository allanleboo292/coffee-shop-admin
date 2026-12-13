import { useEffect, useState } from "react";
import { Link } from "react-router";
import { request } from "../api";
import { useProductsContext } from "../ProductsContext";

export default function Home() {
  const { products } = useProductsContext();
  const [store, setStore] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    request("/store_info")
      .then((data) => setStore(data[0]))
      .catch(() => setError("Could not load store details."));
  }, []);

  if (!store) return <main>{error || "Loading..."}</main>;
  const origins = [...new Set(products.map((p) => p.origin))];
  const cheapest = products.length ? Math.min(...products.map((p) => Number(p.price))) : 0;
  const countFor = (origin) => products.filter((p) => p.origin === origin).length;

  return (
    <>
      <header className="split-hero">
        <div>
          <p className="eyebrow">Roasted in small batches</p>
          <h1>{store.name}</h1>
          <p className="lead">{store.description}</p>
          <Link className="cta" to="/shop">Browse the shop</Link>
        </div>
        <dl className="stats">
          <div><dt>Coffees</dt><dd>{products.length}</dd></div>
          <div><dt>Origins</dt><dd>{origins.length}</dd></div>
          <div><dt>From</dt><dd>${cheapest.toFixed(2)}</dd></div>
        </dl>
      </header>

      <section className="section">
        <h2>Browse by origin</h2>
        <div className="tiles">
          {origins.map((o) => (
            <Link key={o} to="/shop" className="tile">
              <strong>{o}</strong>
              <span>{countFor(o)} {countFor(o) === 1 ? "coffee" : "coffees"}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Popular right now</h2>
        <ul className="rows">
          {products.slice(0, 4).map((p) => (
            <li key={p.id}>
              <Link to={`/shop/${p.id}`}>{p.name}</Link>
              <span>{p.origin}</span>
              <b>${Number(p.price).toFixed(2)}</b>
            </li>
          ))}
        </ul>
      </section>

      <footer className="contact">Questions? Call us on {store.phone_number}</footer>
    </>
  );
}