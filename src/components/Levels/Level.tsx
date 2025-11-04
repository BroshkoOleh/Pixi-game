import { Sprite } from "@pixi/react";
import levelAsset from "../../assets/tilemap.png";
import { GAME_WIDTH, GAME_HEIGHT } from "../../constants/game-world";
import { OFFSET_X, OFFSET_Y } from "../../constants/game-world";

export const Level = () => {
  return (
    <Sprite
      image={levelAsset}
      width={GAME_WIDTH}
      height={GAME_HEIGHT}
      x={OFFSET_X}
      y={OFFSET_Y}
    />
  );
};
