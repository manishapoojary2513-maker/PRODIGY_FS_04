import React, { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", form);
      alert("Registered — please login");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.message || "Register failed");
    }
  };

  return (
    <div className="container-main">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <h2>Create account</h2>
          <form onSubmit={submit}>
            <div className="mb-3">
              <label className="form-label">Full name</label>
              <input name="name" value={form.name} onChange={change} className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input name="email" value={form.email} onChange={change} className="form-control" required />
            </div>
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input name="password" type="password" value={form.password} onChange={change} className="form-control" required />
            </div>
            <button className="btn btn-primary">Create account</button>
          </form>
        </div>
      </div>
    </div>
  );
}
