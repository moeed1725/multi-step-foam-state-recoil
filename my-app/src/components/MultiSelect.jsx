import React from "react";
import { Select } from "antd";

const INTERESTS = ["Sports", "Music", "Coding", "Travel", "Art"];

export default function MultiSelect({ value = [], onChange }) {
  // Convert interests into AntD options
  const options = INTERESTS.map((it) => ({ value: it, label: it }));

  return (
    <Select
      mode="multiple"
      allowClear
      style={{ width: "100%" }}
      placeholder="Select interests..."
      value={value}
      onChange={onChange}
      options={options}
    />
  );
}
