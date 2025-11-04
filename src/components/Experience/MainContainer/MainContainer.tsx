import { Container, Sprite } from "@pixi/react";
import { Texture } from "pixi.js";
import type { PropsWithChildren } from "react";
import backgroundAsset from "../../../assets/space-background-image.jpg";
import heroAsset from "../../../assets/hero.png";
import { useCallback, useMemo, useState } from "react";
import { Level } from "../../Levels/Level";
import { Hero } from "../../Hero/Hero";
import { TILE_SIZE } from "../../../constants/game-world";
import { Camera } from "../../Camera/Camera";
import { Coin } from "../../Coin/Coin";
import coinAssetGold from "../../../assets/coin-gold.png";
import coinAssetRed from "../../../assets/coin-red.png";

interface IMainContainerProps {
  canvasSize: {
    width: number;
    height: number;
  };
}

export const MainContainer = ({
  canvasSize,
  children,
}: PropsWithChildren<IMainContainerProps>) => {
  const [heroPosition, setHeroPosition] = useState({ x: 0, y: 0 });
  const backgroundTexture = useMemo(() => Texture.from(backgroundAsset), []);
  const heroTexture = useMemo(() => Texture.from(heroAsset), []);
  const coinTextureGold = useMemo(() => Texture.from(coinAssetGold), []);
  const coinTextureRed = useMemo(() => Texture.from(coinAssetRed), []);

  const updateHeroPosition = useCallback((x: number, y: number) => {
    setHeroPosition({
      x: Math.floor(x / TILE_SIZE),
      y: Math.floor(y / TILE_SIZE),
    });
  }, []);

  return (
    <Container>
      <Sprite
        texture={backgroundTexture}
        width={canvasSize.width}
        height={canvasSize.height}
      />
      {children}
      <Camera canvasSize={canvasSize} heroPosition={heroPosition}>
      <Level />
      <Hero texture={heroTexture} onMove={updateHeroPosition} />
      <Coin texture={coinTextureGold} x={5} y={10} />
      <Coin texture={coinTextureGold} x={6} y={11} />
      </Camera>
      {/* interface*/}
      <Coin texture={coinTextureRed} x={0} y={1} />
      <Coin texture={coinTextureRed} x={1} y={1} />
      <Coin texture={coinTextureRed} x={2} y={1} />
    </Container>
  );
};
