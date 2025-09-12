import React from "react";
import { useRecoilValue } from "recoil";
import { motion } from "framer-motion";
import { progressSelector } from "../recoil/selectors";

export default function ProgressBar() {
  const progress = useRecoilValue(progressSelector);

  function getProgressColor(p) {
    if (p < 100) return "bg-danger"; // Red until 100%
    return "bg-success";             // Green at 100%
  }

  // Ensure at least 25%
  const adjustedProgress = Math.max(progress, 0);

  return (
    <div className="w-100 px-3 py-2">
      <div className="progress" style={{ height: "12px" }}>
        <motion.div
          className={`progress-bar ${getProgressColor(progress)}`}
          animate={{ width: `${adjustedProgress}%` }}
          transition={{ type: "tween" }}
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin="0"
          aria-valuemax="100"
        />
      </div>
      <div className="mt-2 small text-end">{progress}%</div>
    </div>
  );
}
