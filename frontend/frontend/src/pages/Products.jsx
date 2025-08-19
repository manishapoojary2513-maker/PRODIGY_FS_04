import React, { useEffect, useState } from "react";
import api from "../api";
import ProductCard from "../components/ProductCard";

function readCart() {
  try { return JSON.parse(localStorage.getItem("cart") || "[]"); } catch { return []; }
}
function saveCart(c) { localStorage.setItem("cart", JSON.stringify(c)); window.dispatchEvent(new Event("storage")); }

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch once + then poll every 5s for real-time-ish updates
  useEffect(() => {
    let mounted = true;
    const fetchProducts = async () => {
      try {
        const res = await api.get("/products");
        if (mounted) setProducts(res.data || []);
      } catch (err) {
        // fallback sample if backend unreachable
        if (mounted) setProducts([]);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    fetchProducts();
    const id = setInterval(fetchProducts, 5000);
    return () => { mounted = false; clearInterval(id); };
  }, []);

  const addToCart = (product) => {
    const cart = readCart();
    const idx = cart.findIndex(c=>c._id===product._id);
    if (idx>=0) cart[idx].quantity = (cart[idx].quantity||1)+1;
    else cart.push({...product, quantity:1});
    saveCart(cart);
    alert("Added to cart");
  };

  return (
    <div className="container-main">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Products</h2>
        <small className="text-muted">Updated every 5s</small>
      </div>

      {loading ? <div className="text-center py-5">Loading…</div> : null}

      <div className="row g-3">
        {products.length ? products.map(p => (
          <div className="col-sm-6 col-md-4 col-lg-3" key={p._id}>
            <ProductCard product={p} onAdd={addToCart} />
          </div>
        )) : !loading && <div className="p-4 text-muted">No products found.</div>}
      </div>
    </div>
  );
}
