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
            const clueFontSize = Math.max(
                12,
                Math.floor(cellSize * 0.55)
            );


            scene.add.text(
                startX - 20,
                startY + row * cellSize + cellSize / 2,
                label.join(" "),
                {
                    fontSize: `${clueFontSize}px`,
                    color: "#ffffff"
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
            const clueFontSize = Math.max(
                12,
                Math.floor(cellSize * 0.55)
            );

            scene.add.text(
                startX + col * cellSize + cellSize / 2,
                startY - 10,
                label.join("\n"),
                {
                    fontSize: `${clueFontSize}px`,
                    color: "#ffffff",
                    align: "center"
                }
            )
                .setOrigin(0.5, 1);

        });
    }
}