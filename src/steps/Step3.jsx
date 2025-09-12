import React from "react";
import { motion } from "framer-motion";
import { useSetRecoilState } from "recoil";
import { stepState } from "../recoil/atoms";
import ReviewCard from "../components/ReviewCard";

export default function Step3({ onNext, onPrev }) {
  const setStep = useSetRecoilState(stepState);

  return (
    <motion.div
      key="step3"
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: -100, opacity: 0 }}
      className="p-3" 
    >
      <h2 className="h5 mb-4 fw-medium">Review</h2> 
      {/* text-xl → h5, font-medium → fw-medium */}

      <ReviewCard onEdit={(s) => setStep(s)} />

      <div className="d-flex justify-content-between mt-4">
        <button onClick={onPrev} className="btn btn-secondary text-white px-4 py-2 rounded">
          Back
        </button>
        <button
          onClick={onNext}
          className="btn bg-success text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      </div>
    </motion.div>
  );
}
