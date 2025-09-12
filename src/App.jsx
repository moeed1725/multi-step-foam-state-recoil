import React from "react";
import { useRecoilValue } from "recoil";
import { themeState } from "./recoil/atoms";
import Wizard from "./components/Wizard";

export default function App() {
  const theme = useRecoilValue(themeState);

  return (
    <div
      className={
        theme === "dark"
          ? "bg-dark text-white min-vh-100"
          : "bg-light text-dark min-vh-100"
      }
    >
      <div className="container py-4">
        <Wizard />
      </div>
    </div>
  );
}
