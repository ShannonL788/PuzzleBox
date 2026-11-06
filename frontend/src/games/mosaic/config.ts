import Phaser from "phaser";
import MosaicGameScene from "./scenes/MosaicGameScene";

export const gameConfig: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,

  parent: "phaser-container",

  width: 770,
  height: 770,

  transparent: true,
  audio: {
    noAudio: true
  },

  scene: [MosaicGameScene]
};