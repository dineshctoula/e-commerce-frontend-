import { useCartStore } from "../store/cartStore";

export default function ProductCard({ product }: any) {
  const addToCart = useCartStore((s) => s.addToCart);

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, margin: 10 }}>
      <h3>{product.name}</h3>
      <p>Rs. {product.price}</p>

      <button onClick={() => addToCart(product.id)}>
        Add to Cart
      </button>
    </div>
  );
}