import React from "react";

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="card nmk-card">
      <img src={lap.image || "/images/lap.jpeg"} className="card-img-top nmk-img" alt={product.name} />
      <div className="card-body">
        <h5 className="card-title">{product.name}</h5>
        <p className="card-text text-muted">{product.description?.slice(0, 80)}</p>
        <div className="d-flex justify-content-between align-items-center">
          <strong className="text-primary">${product.price}</strong>
          <button className="btn btn-sm btn-primary" onClick={() => onAdd(product)}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
