import { Link } from "react-router-dom";
import { useCartStore } from "../store/useCartStore";

function Cart() {
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const clearCart = useCartStore((state) => state.clearCart);
  const totalPrice = useCartStore((state) => state.totalPrice);

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-base-200">
        <div className="card bg-base-100 shadow-xl p-8 max-w-md text-center">
          <h1 className="text-3xl font-bold">Cart</h1>
          <p className="py-4 text-base-content/70">
            Your shopping cart is empty.
          </p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">Cart</h1>
        <div className="flex flex-col gap-4">
          {items.map((item) => (
            <div
              key={item.product.id}
              className="card card-side bg-base-100 shadow-xl"
            >
              <figure className="w-32 shrink-0">
                <img src={item.product.image} alt={item.product.name} />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{item.product.name}</h2>
                <p className="text-lg">
                  ${(item.product.price * item.quantity).toFixed(2)}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    className="btn btn-sm btn-outline"
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity - 1)
                    }
                  >
                    −
                  </button>
                  <span className="text-lg font-semibold">
                    {item.quantity}
                  </span>
                  <button
                    className="btn btn-sm btn-outline"
                    onClick={() =>
                      updateQuantity(item.product.id, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                  <button
                    className="btn btn-sm btn-error ml-auto"
                    onClick={() => removeItem(item.product.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-between items-center">
          <p className="text-xl font-bold">Total: ${totalPrice().toFixed(2)}</p>
          <div className="flex gap-2">
            <button className="btn btn-outline" onClick={clearCart}>
              Clear Cart
            </button>
            <Link to="/products" className="btn btn-primary">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
