import React, { useState, useImperativeHandle, forwardRef } from "react";
import { motion } from "framer-motion";
import { useRecoilState } from "recoil";
import { formState } from "../recoil/atoms";
import { Input } from "antd";

// forwardRef so parent can access validate()
const Step1 = forwardRef((props, ref) => {
  const [form, setForm] = useRecoilState(formState);
  const [errors, setErrors] = useState({});

  function validate() {
    const p = form.personal;
    const e = {};

    if (!p.name.trim()) e.name = "Name required";
    if (!p.email.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/))
      e.email = "Valid email required";
    if (!p.age || Number(p.age) <= 0) e.age = "Valid age required";
    if (!p.phone || !/^\d{10,}$/.test(p.phone))
      e.phone = "Valid phone required";

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  // expose validate() to parent
  useImperativeHandle(ref, () => ({
    validate,
  }));

  return (
    <motion.div
      key="step1"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      className="p-3"
    >
      <h2 className="h6 mb-4">Personal Information</h2>

      {/* Bootstrap grid: 2 inputs per row */}
      <div className="row g-3">
        {/* Name */}
        <div className="col-md-6">
          <label className="w-100">
            <span className="small">Name</span>
            <Input
              value={form.personal.name}
              onChange={(e) =>
                setForm((s) => ({
                  ...s,
                  personal: { ...s.personal, name: e.target.value },
                }))
              }
            />
            {errors.name && (
              <span className="text-danger small">{errors.name}</span>
            )}
          </label>
        </div>

        {/* Email */}
        <div className="col-md-6">
          <label className="w-100">
            <span className="small">Email</span>
            <Input
              value={form.personal.email}
              onChange={(e) =>
                setForm((s) => ({
                  ...s,
                  personal: { ...s.personal, email: e.target.value },
                }))
              }
            />
            {errors.email && (
              <span className="text-danger small">{errors.email}</span>
            )}
          </label>
        </div>

        {/* Age */}
        <div className="col-md-6">
          <label className="w-100">
            <span className="small">Age</span>
            <Input
              type="number"
              value={form.personal.age}
              onChange={(e) =>
                setForm((s) => ({
                  ...s,
                  personal: { ...s.personal, age: e.target.value },
                }))
              }
            />
            {errors.age && (
              <span className="text-danger small">{errors.age}</span>
            )}
          </label>
        </div>

        {/* Phone */}
        <div className="col-md-6">
          <label className="w-100">
            <span className="small">Phone</span>
            <Input
              value={form.personal.phone}
              onChange={(e) =>
                setForm((s) => ({
                  ...s,
                  personal: { ...s.personal, phone: e.target.value },
                }))
              }
            />
            {errors.phone && (
              <span className="text-danger small">{errors.phone}</span>
            )}
          </label>
        </div>
      </div>
    </motion.div>
  );
});

export default Step1;
