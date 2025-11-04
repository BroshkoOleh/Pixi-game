import { useCallback, useEffect } from "react";
import { Stage } from "@pixi/react";
import { useState } from "react";
import { calculateCanvasSize } from "../../helpers/common";
import { MainContainer } from "./MainContainer/MainContainer";

export const Experience = () => {
  const [canvaSize, setCanvasSize] = useState(calculateCanvasSize);

  const updateCanvasSize = useCallback(() => {
    setCanvasSize(calculateCanvasSize());
  }, []);

  useEffect(() => {
    window.addEventListener("resize", updateCanvasSize);
    return () => {
      window.removeEventListener("resize", updateCanvasSize);
    };
  }, [updateCanvasSize]);

  return (
    <Stage width={canvaSize.width} height={canvaSize.height}>
      <MainContainer canvasSize={canvaSize}></MainContainer>
    </Stage>
  );
};
