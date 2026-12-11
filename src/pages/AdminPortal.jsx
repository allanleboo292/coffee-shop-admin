import { useNavigate } from "react-router";
import { useProductsContext } from "../ProductsContext";
import ProductForm from "../components/ProductForm";

export default function AdminPortal() {
  const { addProduct } = useProductsContext();
  const navigate = useNavigate();

  async function handleAdd(data) {
    const created = await addProduct(data);
    navigate(`/shop/${created.id}`);
  }

  return (
    <main>
      <ProductForm submitLabel="Add coffee" onSubmit={handleAdd} />
    </main>
  );
}