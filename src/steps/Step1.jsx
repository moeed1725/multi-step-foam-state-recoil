import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useRecoilState } from "recoil";
import { formState } from "../recoil/atoms";

export default function Step1({ onNext }) {
  const [form, setForm] = useRecoilState(formState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setErrors({});
  }, [form.personal]);

  function validate() {
    const p = form.personal;
    const e = {};
    if (!p.name.trim()) e.name = "Name required";
    if (!p.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/))
      e.email = "Valid email required";
    if (!p.age || Number(p.age) <= 0) e.age = "Valid age required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  return (
    <motion.div
      key="step1"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      className="p-4"
    >
      <h2 className="h4 mb-4 fw-medium">Personal Info</h2>

      <div className="d-flex flex-column gap-3">
        {/* Name */}
        <div className="d-flex flex-column">
          <label className="form-label small">Name</label>
          <input
            type="text"
            value={form.personal.name}
            onChange={(e) =>
              setForm((s) => ({
                ...s,
                personal: { ...s.personal, name: e.target.value },
              }))
            }
            className="form-control "
          />
          {errors.name && (
            <div className="text-danger small">{errors.name}</div>
          )}
        </div>

        {/* Email */}
        <div className="d-flex flex-column">
          <label className="form-label small">Email</label>
          <input
            type="email"
            value={form.personal.email}
            onChange={(e) =>
              setForm((s) => ({
                ...s,
                personal: { ...s.personal, email: e.target.value },
              }))
            }
            className="form-control"
          />
          {errors.email && (
            <div className="text-danger small">{errors.email}</div>
          )}
        </div>

        {/* Age */}
        <div className="d-flex flex-column">
          <label className="form-label small">Age</label>
          <input
            type="number"
            value={form.personal.age}
            onChange={(e) =>
              setForm((s) => ({
                ...s,
                personal: { ...s.personal, age: e.target.value },
              }))
            }
            className="form-control"
          />
          {errors.age && (
            <div className="text-danger small">{errors.age}</div>
          )}
        </div>

        {/* Button */}
        <div className="d-flex justify-content-end mt-4">
          <button
            onClick={() => {
              if (validate()) onNext();
            }}
            className="btn bg-success text-white px-4 py-2"
          >
            Next
          </button>
        </div>
      </div>
    </motion.div>
  );
}
