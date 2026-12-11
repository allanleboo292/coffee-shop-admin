import { Link } from "react-router";

function ProductCard({ product }) {
    return (
        <article className="card">
            <h2>
                <Link to={`/shop/${product.id}`}>{product.name}</Link>
            </h2>
            <p>{product.description}</p>
            <p>{product.origin}</p>
            <p>{Number(product.price).toFixed(2)}</p>
        </article>
    )
}
export default ProductCard;