import { Link } from "react-router-dom";
import { useCartStore } from "../store/useCartStore";

function Home() {
  const totalItems = useCartStore((state) => state.totalItems);

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card bg-base-100 shadow-xl p-8 max-w-md text-center">
        <h1 className="text-3xl font-bold">Welcome to Test React Review</h1>
        <p className="py-4 text-base-content/70">
          A React project bootstrapped with Vite, styled with Tailwind CSS and
          DaisyUI.
        </p>
        <div className="card-actions justify-center gap-2">
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
          <Link to="/cart" className="btn btn-outline">
            Cart ({totalItems()})
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
