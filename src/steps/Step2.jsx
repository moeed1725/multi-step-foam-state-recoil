import React, { useState } from "react";
import { motion } from "framer-motion";
import { useRecoilState } from "recoil";
import { formState } from "../recoil/atoms";
import MultiSelect from "../components/MultiSelect";

export default function Step2({ onNext, onPrev }) {
  const [form, setForm] = useRecoilState(formState);
  const [errors, setErrors] = useState({});

  function validate() {
    const e = {};
    if (!form.prefs.interests.length)
      e.interests = "Choose at least one interest";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  return (
    <motion.div
      key="step2"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      className="p-3"
    >
      <h2 className="h6 mb-4">Preferences</h2>
      <div className="d-grid gap-3">
        
       

        {/* Budget */}
        <label className="d-flex flex-column">
          <span className="small">Budget ({form.prefs.budget})</span>
          <input
            type="range"
            min={0}
            max={5000}
            value={form.prefs.budget}
            className="form-range"
            onChange={(e) =>
              setForm((s) => ({
                ...s,
                prefs: { ...s.prefs, budget: Number(e.target.value) },
              }))
            }
          />
        </label>

        {/* Interests */}
        <label className="d-flex flex-column">
          <span className="small">Interests</span>
          <MultiSelect
            value={form.prefs.interests}
            onChange={(next) =>
              setForm((s) => ({
                ...s,
                prefs: { ...s.prefs, interests: next },
              }))
            }
          />
          {errors.interests && (
            <span className="text-danger small">{errors.interests}</span>
          )}
        </label>

        {/* Notifications */}
        <div>
          <span className="small d-block mb-2">Notifications</span>
          

          {Object.keys(form.prefs.notifications).map((k) => (
            <label key={k} className="d-flex align-items-center gap-2 mt-2">
              <input
                type="checkbox"
                checked={form.prefs.notifications[k]}
                onChange={(e) =>
                  setForm((s) => ({
                    ...s,
                    prefs: {
                      ...s.prefs,
                      notifications: {
                        ...s.prefs.notifications,
                        [k]: e.target.checked,
                      },
                    },
                  }))
                }
              />
              <span className="text-capitalize">{k}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="d-flex justify-content-between mt-4">
        <button onClick={onPrev} className="text-white btn bg-secondary px-4 py-2">
          Back
        </button>
        <button
          onClick={() => {
            if (validate()) onNext();
          }}
          className="btn bg-success px-4 py-2"
        >
          Next
        </button>
      </div>
    </motion.div>
  );
}
