import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Step4({ onRestart }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <motion.div
      key="step4"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      className="p-4 d-flex flex-column align-items-center gap-3"
    >
      {loading ? (
        <div className="text-center">
          <div className="mb-3">Submitting...</div>
          {/* Bootstrap spinner */}
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <div className="display-3">✔</div>
            <h3 className="mt-2 h5 fw-semibold">Success!</h3>
            <p className="mt-1 small">Your data has been submitted.</p>
          </motion.div>

          <div className="mt-3">
            <button
              onClick={onRestart}
              className="btn btn-outline-secondary px-4 py-2 rounded"
            >
              Start Over
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
