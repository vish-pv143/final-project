import React, { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", date: "", message: "" });
  const [errors, setErrors] = useState({});

  const todayIso = new Date().toISOString().slice(0,10);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!re.test(form.email)) e.email = "Invalid email";
    }
    if (!form.date) e.date = "Date is required";
    else if (form.date < todayIso) e.date = "Date must not be in the past";
    return e;
  };

  const handleSubmit = (evt) => {
    evt.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length === 0) {
      console.log("Form submitted:", form);
      alert("Form submitted — check console");
      setForm({ name: "", email: "", date: "", message: "" });
    }
  };

  return (
    <div>
      <h2>Contact</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label">Name *</label>
          <input className={`form-control ${errors.name ? "is-invalid": ""}`} value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} />
          <div className="invalid-feedback">{errors.name}</div>
        </div>

        <div className="mb-3">
          <label className="form-label">Email *</label>
          <input className={`form-control ${errors.email ? "is-invalid": ""}`} value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} />
          <div className="invalid-feedback">{errors.email}</div>
        </div>

        <div className="mb-3">
          <label className="form-label">Date *</label>
          <input type="date" className={`form-control ${errors.date ? "is-invalid": ""}`} value={form.date} onChange={(e) => setForm({...form, date: e.target.value})} min={todayIso}/>
          <div className="invalid-feedback">{errors.date}</div>
        </div>

        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea className="form-control" value={form.message} onChange={(e) => setForm({...form, message: e.target.value})} />
        </div>

        <button className="btn btn-primary" type="submit">Submit</button>
      </form>
    </div>
  );
}
