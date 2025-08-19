import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="container-main">
      <div className="row align-items-center">
        <div className="col-md-7">
          <h1 className="display-5">Welcome to <span className="text-primary">NMK Shopping</span></h1>
          <p className="lead text-muted">Browse local products, add to cart, and checkout. This demo updates product listings in near-real-time.</p>
          <Link to="/products" className="btn btn-primary btn-lg">Shop Products</Link>
        </div>
        <div className="col-md-5 text-center">
          <img src="/images/banner1.jpg" alt="banner" className="img-fluid rounded shadow-sm" />
        </div>
      </div>
    </div>
  );
}
