import { useParams, Link } from "react-router-dom";
import { useProductStore } from "../store/useProductStore";
import { useCartStore } from "../store/useCartStore";

function ProductDetails() {
  const { productId } = useParams<{ productId: string }>();
  const products = useProductStore((state) => state.products);
  const addItem = useCartStore((state) => state.addItem);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <div className="card bg-base-100 shadow-xl p-8 text-center">
          <h1 className="text-2xl font-bold">Product not found</h1>
          <Link to="/products" className="btn btn-primary mt-4">
            Back to Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200 p-8">
      <div className="card bg-base-100 shadow-xl max-w-lg w-full">
        <figure>
          <img src={product.image} alt={product.name} />
        </figure>
        <div className="card-body">
          <h1 className="card-title text-2xl">{product.name}</h1>
          <p className="text-base-content/70">{product.description}</p>
          <p className="text-xl font-bold">${product.price.toFixed(2)}</p>
          <div className="card-actions justify-end gap-2 mt-4">
            <Link to="/products" className="btn btn-outline">
              Back
            </Link>
            <button
              className="btn btn-primary"
              onClick={() => addItem(product)}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
