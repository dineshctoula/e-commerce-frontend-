import { useEffect } from "react";
import { useCartStore } from "../store/cartStore";

export default function Cart() {
  const cart = useCartStore((s) => s.cart);
  const fetchCart = useCartStore((s) => s.fetchCart);
  const updateCart = useCartStore((s) => s.updateCart);
  const removeItem = useCartStore((s) => s.removeItem);
  const checkout = useCartStore((s) => s.checkout);

  useEffect(() => {
    fetchCart();
  }, []);

  const total = cart.reduce(
    (sum, item) => sum + item.quantity * item.product.price,
    0
  );

  return (
    <div style={{ padding: 20 }}>
      <h2>My Cart</h2>

      {cart.map((item) => (
        <div key={item.id}>
          <h4>{item.product.name}</h4>
          <p>Price: {item.product.price}</p>

          <input
            type="number"
            value={item.quantity}
            onChange={(e) =>
              updateCart(item.id, Number(e.target.value))
            }
          />

          <button onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      ))}

      <h3>Total: Rs. {total}</h3>

      <button
        onClick={checkout}
        style={{ marginTop: 20, padding: 10 }}
      >
        Checkout
      </button>
    </div>
  );
}