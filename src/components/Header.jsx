import React from "react";
import { useRecoilState, useSetRecoilState } from "recoil";
import { themeState, formState } from "../recoil/atoms";

export default function Header() {
  const [theme, setTheme] = useRecoilState(themeState);
  const setFormTheme = useSetRecoilState(formState);

  function toggle() {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    setFormTheme((prev) => ({
      ...prev,
      prefs: { ...prev.prefs, themePref: next },
    }));
  }

  return (
    <header className="w-100 d-flex align-items-center justify-content-between px-3 py-2 border-bottom">
      <h1 className="h5 fw-semibold m-0">Multi-Step Wizard</h1>
      <button
        onClick={toggle}
        className="btn btn-outline-secondary rounded-pill px-3 py-1"
      >
        {theme === "light" ? "🌤️ Light" : "🌙 Dark"}
      </button>
    </header>
  );
}
