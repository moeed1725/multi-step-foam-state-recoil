import React from "react";
import { useRecoilState, useSetRecoilState } from "recoil";
import { themeState, formState } from "../recoil/atoms";
import { Segmented } from "antd";

export default function Header() {
  const [theme, setTheme] = useRecoilState(themeState);
  const setFormTheme = useSetRecoilState(formState);

  function toggle(next) {
    setTheme(next);
    setFormTheme((prev) => ({
      ...prev,
      prefs: { ...prev.prefs, themePref: next },
    }));
  }

  return (
    <header className="w-100 d-flex align-items-center justify-content-between px-3 py-2 border-bottom">
      <h1 className="h5 fw-semibold m-0">Multi-Step Wizard</h1>
      <Segmented
        options={[
          { label: "🌤️ Light", value: "light" },
          { label: "🌙 Dark", value: "dark" },
        ]}
        value={theme}
        onChange={toggle}
      />
    </header>
  );
}
