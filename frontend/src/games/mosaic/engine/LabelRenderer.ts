import Phaser from "phaser";

export default class LabelRenderer {

    public static renderRowLabels(
        scene: Phaser.Scene,
        rowLabels: number[][],
        startX: number,
        startY: number,
        cellSize: number
    ): void {

        rowLabels.forEach((label, row) => {

            scene.add.text(
                startX - 20,
                startY + row * cellSize + cellSize / 2,
                label.join(" "),
                {
                    fontSize: `${Math.max(10, cellSize * 0.45)}px`,
                    color: "#000000"
                }
            )
            .setOrigin(1, 0.5);

        });
    }

    public static renderColumnLabels(
        scene: Phaser.Scene,
        columnLabels: number[][],
        startX: number,
        startY: number,
        cellSize: number
    ): void {

        columnLabels.forEach((label, col) => {

            scene.add.text(
                startX + col * cellSize + cellSize / 2,
                startY - 10,
                label.join("\n"),
                {
                    fontSize: `${Math.max(10, cellSize * 0.45)}px`,
                    color: "#000000",
                    align: "center"
                }
            )
            .setOrigin(0.5, 1);

        });
    }
}