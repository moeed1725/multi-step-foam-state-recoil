import React, { useState } from "react";
import { motion } from "framer-motion";
import { useRecoilState } from "recoil";
import { formState } from "../recoil/atoms";
import MultiSelect from "../components/MultiSelect";
import { Slider, Button, ConfigProvider } from "antd";
import { createStyles } from "antd-style";

// ✅ Gradient button styles
const useStyle = createStyles(({ prefixCls, css }) => ({
  linearGradientButton: css`
    &.${prefixCls}-btn-primary:not([disabled]):not(.${prefixCls}-btn-dangerous) {
      > span {
        position: relative;
      }

      &::before {
        content: "";
        background: linear-gradient(135deg, #6253e1, #04befe);
        position: absolute;
        inset: -1px;
        opacity: 1;
        transition: all 0.3s;
        border-radius: inherit;
      }

      &:hover::before {
        opacity: 0;
      }
    }
  `,
}));

export default function Step2({ onNext, onPrev }) {
  const [form, setForm] = useRecoilState(formState);
  const [errors, setErrors] = useState({});
  const { styles } = useStyle(); // ✅ now styles available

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
          <Slider
            min={0}
            max={5000}
            value={form.prefs.budget}
            onChange={(value) =>
              setForm((s) => ({
                ...s,
                prefs: { ...s.prefs, budget: value },
              }))
            }
            tooltip={{ open: true }}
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
     
           
        
   
    </motion.div>
  );
}
