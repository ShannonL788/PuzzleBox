import Phaser from "phaser";
import { CellState } from "../prefabs/GridCell";
import WinChecker from "./WinChecker";
import type { Puzzle } from "../types/Puzzle";
import { completePuzzle } from "../../../services/mosaicService";

export default class Board {
    private cells: Phaser.GameObjects.Rectangle[][] = [];
    private states: CellState[][] = [];
    private puzzle: Puzzle;
    private scene: Phaser.Scene;
    private puzzleSolved = false;
    private marks: Phaser.GameObjects.Text[][] = [];
    private userId: number;

    private CELL_SIZE: number;

    constructor(
        scene: Phaser.Scene,
        puzzle: Puzzle,
        startX: number,
        startY: number,
        cellSize: number,
    ) {

        console.log("Creating board with puzzle:", puzzle);

        this.puzzle = puzzle;
        this.scene = scene;
        this.CELL_SIZE = cellSize;
        this.userId = Number(
            localStorage.getItem("userId")
        );
        scene.input.mouse?.disableContextMenu();

        console.log(
            "Logged in User:",
            this.userId
        );

        for (let row = 0; row < puzzle.height; row++) {

            this.cells[row] = [];
            this.states[row] = [];
            this.marks[row] = [];

            for (let col = 0; col < puzzle.width; col++) {

                this.states[row][col] = CellState.EMPTY;

                const cell = scene.add.rectangle(
                    startX + col * this.CELL_SIZE,
                    startY + row * this.CELL_SIZE,
                    this.CELL_SIZE,
                    this.CELL_SIZE,
                    0xffffff
                )
                    .setOrigin(0)
                    .setStrokeStyle(1, 0x000000)
                    .setInteractive();

                this.cells[row][col] = cell;

                cell.on("pointerdown", (pointer: Phaser.Input.Pointer) => {

                    if (pointer.button === 0) {
                        this.handleLeftClick(row, col);
                    }

                    if (pointer.button === 2) {
                        this.handleRightClick(row, col);
                    }
                });
            }
        }
    }

    private handleLeftClick(row: number, col: number): void {

        const cell = this.cells[row][col];

        if (this.states[row][col] === CellState.MARKED) {
            return;
        }

        if (this.states[row][col] === CellState.FILLED) {

            this.states[row][col] = CellState.EMPTY;
            cell.setFillStyle(0xffffff);

        } else {

            this.states[row][col] = CellState.FILLED;
            cell.setFillStyle(0x6f4cff); // Purple
        }

        this.checkWin();
    }

    private handleRightClick(row: number, col: number): void {

        if (this.states[row][col] === CellState.FILLED) {
            return;
        }

        const cell = this.cells[row][col];

        if (this.states[row][col] === CellState.MARKED) {

            this.states[row][col] = CellState.EMPTY;

            this.marks[row][col]?.destroy();

            cell.setFillStyle(0xffffff);

        } else {

            this.states[row][col] = CellState.MARKED;

            const x = this.scene.add.text(
                cell.x + this.CELL_SIZE / 2,
                cell.y + this.CELL_SIZE / 2,
                "X",
                {
                    fontSize: "32px",
                    color: "#ff0000"
                }
            );

            x.setOrigin(0.5);

            this.marks[row][col] = x;
        }
    }

    private async checkWin(): Promise<void> {
        if (this.puzzleSolved) {
            return;
        }

        const solved = WinChecker.checkWin(
            this.states,
            this.puzzle.solution
        );

        if (solved) {
            this.puzzleSolved = true;
            this.revealArtwork();

            await completePuzzle(
                this.userId,
                this.puzzle.id
            );

            const box = this.scene.add.rectangle(
                600,
                400,
                500,
                200,
                0x000000,
                0.8
            );

            const text = this.scene.add.text(
                450,
                380,
                "Puzzle Solved!",
                {
                    fontSize: "40px",
                    color: "#ffffff"
                }
            );
        }
    }

    private revealArtwork(): void {

        console.log(this.puzzle);
        console.log(this.puzzle.colour_grid);

        for (
            let row = 0;
            row < this.puzzle.height;
            row++
        ) {

            for (
                let col = 0;
                col < this.puzzle.width;
                col++
            ) {

                const colour =
                    this.puzzle.colour_grid[row][col];

                if (!colour) {
                    continue;
                }

                const phaserColour =
                    Phaser.Display.Color
                        .HexStringToColor(colour)
                        .color;

                this.cells[row][col]
                    .setFillStyle(phaserColour);
            }
        }
    }

}