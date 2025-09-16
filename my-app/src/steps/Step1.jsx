import React, { useState } from "react";
import { motion } from "framer-motion";
import { useRecoilState } from "recoil";
import { formState } from "../recoil/atoms";
import { Input } from "antd";

export default function Step1() {
  const [form, setForm] = useRecoilState(formState);
  const [errors, setErrors] = useState({});

  // field-level validation
  function validateField(field, value) {
    switch (field) {
      case "name":
        if (!value?.trim()) return "Name required";
        if (!/^[A-Za-z\s]+$/.test(value))
          return "Name must contain only letters";
        return "";
      case "email":
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value))
          return "Valid email required";
        return "";
      case "age":
        if (!value || Number(value) <= 0) return "Valid age required";
        return "";
      case "phone":
        if (!/^\d{10,}$/.test(value)) return "Valid phone required";
        return "";
      default:
        return "";
    }
  }

  // on change update + validate instantly
  function handleChange(e) {
    const { name, value } = e.target;

    // update recoil state
    setForm((prev) => ({
      ...prev,
      personal: { ...prev.personal, [name]: value },
    }));

    // validate this field
    const msg = validateField(name, value);
    setErrors((prev) => {
      const copy = { ...prev };
      if (msg) copy[name] = msg;
      else delete copy[name];
      return copy;
    });
  }

  return (
    <motion.div
      key="step1"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      className="p-3"
    >
      <h2 className="h6 mb-4">Personal Information</h2>

      <div className="row g-3">
        {/* Name */}
        <div className="col-md-6">
          <label className="w-100">
            <span className="small">Name</span>
            <Input
              name="name"
              value={form.personal.name}
              onChange={handleChange}
            />
            {errors?.name && (
              <span className="text-danger small">{errors.name}</span>
            )}
          </label>
        </div>

        {/* Email */}
        <div className="col-md-6">
          <label className="w-100">
            <span className="small">Email</span>
            <Input
              name="email"
              value={form.personal.email}
              onChange={handleChange}
            />
            {errors?.email && (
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
              name="age"
              value={form.personal.age}
              onChange={handleChange}
            />
            {errors?.age && (
              <span className="text-danger small">{errors.age}</span>
            )}
          </label>
        </div>

        {/* Phone */}
        <div className="col-md-6">
          <label className="w-100">
            <span className="small">Phone</span>
            <Input
              name="phone"
              value={form.personal.phone}
              onChange={handleChange}
            />
            {errors?.phone && (
              <span className="text-danger small">{errors.phone}</span>
            )}
          </label>
        </div>
      </div>
    </motion.div>
  );
}
