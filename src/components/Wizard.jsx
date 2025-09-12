import React from "react";
import { useRecoilState, useSetRecoilState, useRecoilValue } from "recoil";
import { AnimatePresence } from "framer-motion";
import { stepState, formState, themeState } from "../recoil/atoms";
import Header from "./Header";
import ProgressBar from "./ProgressBar";
import Step1 from "../steps/Step1";
import Step2 from "../steps/Step2";
import Step3 from "../steps/Step3";
import Step4 from "../steps/Step4";
import NavigationButtons from "./NavigationButtons"; // ✅ import

export default function Wizard() {
  const [step, setStep] = useRecoilState(stepState);
  const setForm = useSetRecoilState(formState);
  const theme = useRecoilValue(themeState);

  function next() {
    setStep((s) => Math.min(4, s + 1));
  }
  function prev() {
    setStep((s) => Math.max(1, s - 1));
  }
  function restart() {
    setForm({
      personal: { name: "", email: "", age: "" },
      prefs: {
        themePref: "light",
        budget: 1000,
        interests: [],
        notifications: { email: false, sms: false, push: false },
      },
    });
    setStep(1);
  }

  return (
    <div
      className={`container my-4 shadow rounded overflow-hidden ${
        theme === "dark" ? "bg-dark text-white" : "bg-light text-dark"
      }`}
    >
      <Header />
      <ProgressBar />

      <div className="p-4">
        <AnimatePresence mode="wait">
          {step === 1 && <Step1 />}
          {step === 2 && <Step2 />}
          {step === 3 && <Step3 />}
          {step === 4 && <Step4 onRestart={restart} />}
        </AnimatePresence>

        {/* ✅ Navigation buttons shown under steps */}
        {step < 4 && (
          <NavigationButtons
            step={step}
            onPrev={prev}
            onNext={next}
            isLastStep={step === 3}
          />
        )}
      </div>
    </div>
  );
}
