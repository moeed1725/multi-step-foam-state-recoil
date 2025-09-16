import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { RecoilRoot } from "recoil";
import 'bootstrap/dist/css/bootstrap.min.css';
import "antd/dist/reset.css";   // AntD v5 (latest)

ReactDOM.createRoot(document.getElementById("root")).render(
  <RecoilRoot>
    <App />
  </RecoilRoot>
);
