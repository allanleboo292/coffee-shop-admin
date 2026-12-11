import { useProductsContext } from "../ProductsContext";
import ProductCard from "../components/ProductCard";

function Shop(){
    const { products, loading, error} = useProductsContext();

    return (
        <main className="grid">
            {loading && <p>Loading...</p>}
            {error && <p role="alert"></p>}
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
        </main>
    );
}
export default Shop;