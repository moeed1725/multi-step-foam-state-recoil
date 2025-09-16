import React, { useState } from "react";
import { useRecoilState, useSetRecoilState, useRecoilValue } from "recoil";
import { AnimatePresence } from "framer-motion";
import { stepState, formState, themeState } from "../recoil/atoms";
import { ageCategorySelector, budgetCategorySelector } from "../recoil/selectors";
import Header from "./Header";
import ProgressBar from "./ProgressBar";
import Step1 from "../steps/Step1";
import Step2 from "../steps/Step2";
import Step3 from "../steps/Step3"; // review screen
import Step4 from "../steps/Step4"; // thank you / restart
import NavigationButtons from "./NavigationButtons";
import axios from "axios";

export default function Wizard() {
  const [step, setStep] = useRecoilState(stepState);
  const form = useRecoilValue(formState);
  const ageCategory = useRecoilValue(ageCategorySelector);
  const budgetCategory = useRecoilValue(budgetCategorySelector);
  const setForm = useSetRecoilState(formState);
  const theme = useRecoilValue(themeState);

  const [errors, setErrors] = useState({}); // ✅ central errors state

  const totalSteps = 3; // step 3 = review, step 4 = thank you

  function next() {
    if (step < totalSteps) {
      setStep((s) => s + 1);
    }
  }

  function prev() {
    setStep((s) => Math.max(1, s - 1));
  }

  function restart() {
    setForm({
      personal: { name: "", email: "", age: "", phone: "" },
      prefs: {
        themePref: "light",
        budget: 1000,
        interests: [],
        notifications: { email: false, sms: false, push: false },
      },
    });
    setStep(1);
    setErrors({});
  }

  // ✅ Validation logic for Step1
 function validateStep1() {
  const p = form.personal;
  const e = {};

  // Name
  if (!p.name?.trim()) {
    e.name = "Name required";
  } else if (!/^[A-Za-z\s]+$/.test(p.name)) {
    e.name = "Name must contain only letters";
  }

  // Email
  if (!p.email?.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/))
    e.email = "Valid email required";

  // Age
  if (!p.age || Number(p.age) <= 0) e.age = "Valid age required";

  // Phone
  if (!p.phone || !/^\d{10,}$/.test(p.phone))
    e.phone = "Valid phone required";

  setErrors(e);
  return Object.keys(e).length === 0;
}


  async function handleSubmit() {
    console.log("🚀 handleSubmit triggered");

    const payload = { ...form, ageCategory, budgetCategory };
    console.log("Submitting payload:", payload);

    try {
      const response = await axios.post("http://localhost:3000/User", payload, {
        headers: { "Content-Type": "application/json" },
      });

      console.log("✅ Server response:", response.data);
  
      setStep(4);
    } catch (error) {
      if (error.response) {
        console.error("❌ Server responded with error:", error.response.status, error.response.data);
      } else if (error.request) {
        console.error("❌ No response from server. Request:", error.request);
      } else {
        console.error("❌ Axios error:", error.message);
      }
      alert("❌ Submission failed! Check console for details.");
    }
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
          {step === 1 && <Step1 errors={errors} />} {/* ✅ pass errors */}
          {step === 2 && <Step2 />}
          {step === 3 && <Step3 />}
          {step === 4 && <Step4 onRestart={restart} />}
        </AnimatePresence>

        {step <= totalSteps && (
          <NavigationButtons
            step={step}
            onPrev={prev}
            onNext={next}
            isLastStep={step === totalSteps}
            onSubmit={handleSubmit}
            validate={step === 1 ? validateStep1 : undefined} // ✅ lifted validation
          />
        )}
      </div>
    </div>
  );
}
