import { Link, useNavigate, useParams } from "react-router";
import { useProductsContext } from "../ProductsContext";
import { useAuth } from "../AuthContext";
import ProductCard from "../components/ProductCard";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, loading, deleteProduct } = useProductsContext();
  const { isAdmin } = useAuth(); // hooks go before any early return
  const product = products.find((p) => p.id === id);

  if (!product) return <main>{loading ? "Loading..." : "Product not found."}</main>;

  async function handleDelete() {
    if (!window.confirm(`Delete ${product.name}?`)) return;
    try {
      await deleteProduct(id);
      navigate("/shop");
    } catch {
      window.alert("Could not delete. Try again.");
    }
  }

  return (
    <main className="panel">
      <ProductCard product={product} />
      {isAdmin && (
        <>
          <Link to={`/admin/edit/${id}`}>Edit</Link>
          <button onClick={handleDelete}>Delete</button>
        </>
      )}
    </main>
  );
}