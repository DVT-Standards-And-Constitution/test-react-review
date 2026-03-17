import { Link } from "react-router-dom";
import { useProductStore } from "../store/useProductStore";
import { useCartStore } from "../store/useCartStore";

function ProductList() {
  const products = useProductStore((state) => state.products);
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="min-h-screen bg-base-200 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Product List</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {products.map((product) => (
            <div key={product.id} className="card bg-base-100 shadow-xl">
              <figure>
                <img src={product.image} alt={product.name} />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{product.name}</h2>
                <p className="text-base-content/70">{product.description}</p>
                <p className="text-lg font-semibold">${product.price.toFixed(2)}</p>
                <div className="card-actions justify-end gap-2">
                  <Link
                    to={`/products/${product.id}`}
                    className="btn btn-outline btn-sm"
                  >
                    Details
                  </Link>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={() => addItem(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProductList;
