import React from "react";
import { Button } from "antd";

export default function NavigationButtons({
  step,
  onPrev,
  onNext,
  validate,
  isLastStep,
}) {
  return (
    <div className="d-flex justify-content-between mt-4">
      {/* Back (only visible if step > 1) */}
      {step > 1 && (
        <Button
          size="large"
          style={{
            background: "linear-gradient(135deg, #ff9a9e, #fad0c4)",
            border: "none",
            color: "#fff",
          }}
          onClick={onPrev}
        >
          Back
        </Button>
      )}

      {/* Next / Finish */}
      <Button
        type="primary"
        size="large"
        style={{
          background: "linear-gradient(135deg, #6253e1, #04befe)",
          border: "none",
        }}
        onClick={() => {
          if (!validate || validate()) {
            onNext();
          }
        }}
      >
        {isLastStep ? "Finish" : "Next"}
      </Button>
    </div>
  );
}
