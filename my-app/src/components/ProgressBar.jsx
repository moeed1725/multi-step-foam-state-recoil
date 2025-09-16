import React from "react";
import { Progress } from "antd";
import { useRecoilValue } from "recoil";
import { progressSelector } from "../recoil/selectors";
import { themeState } from "../recoil/atoms";

export default function ProgressBar() {
  const progress = useRecoilValue(progressSelector);
  const themeMode = useRecoilValue(themeState);

  return (
    <Progress
      percent={progress}
      showInfo={false}
      strokeColor={
        themeMode === "dark"
          ? { from: "#00b96b", to: "#065239ff" } // green gradient in dark mode
          : { from: "#4b92f4ff", to: "#0e85c1ff" } // blue gradient in light mode
      }
    />
  );
}
