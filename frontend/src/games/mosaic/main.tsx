import { useEffect, useRef } from "react";
import Phaser from "phaser";
import { gameConfig } from "./config";

export default function MosaicGame() {
  const gameRef = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    gameRef.current = new Phaser.Game(gameConfig);

    return () => {
      gameRef.current?.destroy(true);
    };
  }, []);

  return <div id="phaser-container" />;
}