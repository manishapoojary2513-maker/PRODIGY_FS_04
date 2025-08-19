import React, { useEffect, useState } from "react";

const channel = typeof window !== "undefined" && "BroadcastChannel" in window ? new BroadcastChannel("nmk_cart") : null;

function readCart() { try { return JSON.parse(localStorage.getItem("cart") || "[]"); } catch { return []; } }
function writeCart(cart) { localStorage.setItem("cart", JSON.stringify(cart)); window.dispatchEvent(new Event("storage")); if (channel) channel.postMessage({ type: "cart_update", cart }); }

export default function Cart() {
  const [cart, setCart] = useState(readCart());

  useEffect(() => {
    const onStorage = () => setCart(readCart());
    window.addEventListener("storage", onStorage);
    if (channel) channel.onmessage = (ev) => {
      if (ev.data?.type === "cart_update") setCart(ev.data.cart || readCart());
    };
    return () => {
      window.removeEventListener("storage", onStorage);
      if (channel) channel.close();
    };
  }, []);

  const updateQty = (id, qty) => {
    const next = cart.map(i => i._id === id ? { ...i, quantity: qty } : i);
    setCart(next); writeCart(next);
  };

  const removeItem = (id) => {
    const next = cart.filter(i => i._id !== id);
    setCart(next); writeCart(next);
  };

  const subtotal = cart.reduce((s,i) => s + (i.price * (i.quantity||1)), 0).toFixed(2);

  const checkout = () => {
    alert(`Checkout total: $${subtotal} (demo)`);
    setCart([]); writeCart([]);
  };

  return (
    <div className="container-main">
      <h2>Your Cart</h2>
      {!cart.length ? <div className="p-4 text-muted">Cart is empty. Add some products.</div> : (
        <>
          <div className="list-group mb-3">
            {cart.map(item => (
              <div key={item._id} className="list-group-item d-flex align-items-center">
                <img src={item.image || "/images/placeholder.png"} alt="" style={{ width: 96, height: 64, objectFit: "cover", borderRadius: 6 }} />
                <div className="ms-3 me-auto">
                  <div className="fw-bold">{item.name}</div>
                  <div className="text-muted">${item.price}</div>
                </div>
                <div style={{ width: 120 }} className="d-flex align-items-center">
                  <input type="number" min="1" value={item.quantity || 1} className="form-control form-control-sm me-2"
                    onChange={(e) => updateQty(item._id, Math.max(1, Number(e.target.value)))} />
                  <button className="btn btn-sm btn-outline-danger" onClick={() => removeItem(item._id)}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <div>
              <div className="text-muted">Subtotal</div>
              <h4>${subtotal}</h4>
            </div>
            <div>
              <button className="btn btn-primary btn-lg" onClick={checkout}>Checkout</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
