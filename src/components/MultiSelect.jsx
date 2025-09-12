import React, { useState } from "react";

const INTERESTS = ["Sports", "Music", "Coding", "Travel", "Art"];

export default function MultiSelect({ value = [], onChange }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="dropdown w-100">
      <button
        className="btn btn-outline-secondary  w-100 text-start"
        type="button"
        onClick={() => setOpen((s) => !s)}
        aria-expanded={open}
      >
        {value.length === 0 ? "Select interests..." : value.join(", ")}
      </button>

      {open && (
        <div className="dropdown-menu show w-100 p-2 shadow-sm">
          {INTERESTS.map((it) => (
            <label key={it} className="dropdown-item d-flex align-items-center gap-2">
              <input
                type="checkbox"
                className="form-check-input me-2"
                checked={value.includes(it)}
                onChange={(e) =>
                  onChange(
                    e.target.checked
                      ? [...value, it]
                      : value.filter((v) => v !== it)
                  )
                }
              />
              <span>{it}</span>
            </label>
          ))}

          <div className="dropdown-divider"></div>
         
        </div>
      )}
    </div>
  );
}
