import { useNavigate, useParams } from "react-router";
import { useProductsContext } from "../ProductsContext";
import ProductForm from "../components/ProductForm";

export default function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, loading, updateProduct } = useProductsContext();
  const product = products.find((p) => p.id === id);

  if (!product) return <main>{loading ? "Loading..." : "Product not found."}</main>;

  async function handleSave(data) {
    await updateProduct(id, data);
    navigate(`/shop/${id}`);
  }

  return (
    <main>
      <ProductForm key={id} initial={product} submitLabel="Save changes" onSubmit={handleSave} />
    </main>
  );
}
