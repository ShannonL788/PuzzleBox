import Phaser from "phaser";
import MosaicGameScene from "./scenes/MosaicGameScene";

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,

  parent: "phaser-container",

  width: 850,
  height: 850,

  transparent: true,
  audio: {
    noAudio: true
  },

  scene: [MosaicGameScene]
};