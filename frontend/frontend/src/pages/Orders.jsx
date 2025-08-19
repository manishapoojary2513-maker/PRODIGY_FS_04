import { useCart } from "../context/CartContext";

function Orders() {
  const { cart } = useCart();

  return (
    <div className="orders">
      <h2>Your Orders</h2>
      {cart.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <ul>
          {cart.map((item, idx) => (
            <li key={idx}>{item.name} - ₹{item.price}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Orders;
