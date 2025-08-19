import React from "react";

export default function Footer() {
  return (
    <footer className="nmk-footer">
      <div className="container-main d-flex justify-content-between align-items-center">
        <div>
          <h5 className="mb-1">NMK Shopping</h5>
          <small className="text-muted">Local store demo — built with React & Bootstrap</small>
        </div>
        <div>
          <small className="text-muted">© {new Date().getFullYear()}</small>
        </div>
      </div>
    </footer>
  );
}
