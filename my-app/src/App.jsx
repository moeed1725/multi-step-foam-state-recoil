import React, { useEffect } from "react";
import { ConfigProvider, theme as antdTheme } from "antd";
import { useRecoilValue } from "recoil";
import { themeState } from "./recoil/atoms";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Wizard from "./components/Wizard";
import Admin from "./components/Admin"; // admin panel

export default function App() {
  const themeMode = useRecoilValue(themeState);
  const isDark = themeMode === "dark";

  useEffect(() => {
    document.body.style.backgroundColor = isDark ? "#000" : "#f5f5f5";
    document.body.style.color = isDark ? "#fff" : "#000";
    return () => {
      document.body.style.backgroundColor = "";
      document.body.style.color = "";
    };
  }, [isDark]);

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark
          ? antdTheme.darkAlgorithm
          : antdTheme.defaultAlgorithm,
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
      <Router>
        <div className="container p-3">
          <Routes>
            {/* Wizard Form */}
            <Route path="/" element={<Wizard />} />

            {/* Admin Dashboard */}
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </div>
      </Router>
    </ConfigProvider>
  );
}
