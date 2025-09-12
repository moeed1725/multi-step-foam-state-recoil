import React, { useState, useEffect } from "react";
import { ConfigProvider, theme as antdTheme } from "antd";
import { useRecoilValue } from "recoil";
import { themeState } from "./recoil/atoms";
import Wizard from "./components/Wizard";
import NavigationButtons from "./components/NavigationButtons";

export default function App() {
  const themeMode = useRecoilValue(themeState);
  const isDark = themeMode === "dark";
  const [step, setStep] = useState(1);
  const totalSteps = 3; // adjust based on your wizard length

  useEffect(() => {
    document.body.style.backgroundColor = isDark ? "#000" : "#f5f5f5";
    document.body.style.color = isDark ? "#fff" : "#000";
    return () => {
      document.body.style.backgroundColor = "";
      document.body.style.color = "";
    };
  }, [isDark]);

  function handlePrev() {
    if (step > 1) setStep((s) => s - 1);
  }

  function handleNext() {
    if (step < totalSteps) setStep((s) => s + 1);
  }

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
        token: isDark
          ? {
              colorBgContainer: "#2a2a2a",
              colorBorder: "#444",
              colorText: "#fff",
              colorTextPlaceholder: "#aaa",
              colorPrimary: "#00b96b",
            }
          : {
              colorPrimary: "#1677ff",
            },
      }}
    >
      <div className="container p-3">
        {/* Wizard gets step from parent */}
        <Wizard step={step} />

        {/* Navigation buttons */}
      
      </div>
    </ConfigProvider>
  );
}
