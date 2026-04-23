import { useEffect } from "react";
import { useOrderStore } from "../store/orderStore";

export default function Orders() {
  const { orders, fetchOrders } = useOrderStore();

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>My Orders</h2>

      {orders.map((order) => (
        <div key={order.id} style={{ marginBottom: 20 }}>
          <h3>Order ID: {order.id}</h3>
          <p>Status: {order.status}</p>
          <p>Total: Rs. {order.total}</p>

          <h4>Items:</h4>
          {order.items.map((item: any) => (
            <div key={item.id}>
              {item.product.name} × {item.quantity}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}