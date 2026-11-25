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
    private dragState: CellState | null = null;
    private draggedCells = new Set<number>();
    private boardStartX: number;
    private boardStartY: number;

    private CELL_SIZE: number;

    constructor(
        scene: Phaser.Scene,
        puzzle: Puzzle,
        startX: number,
        startY: number,
        cellSize: number,
    ) {
        this.puzzle = puzzle;
        this.scene = scene;
        this.CELL_SIZE = cellSize;
        this.boardStartX = startX;
        this.boardStartY = startY;
        this.userId = Number(
            localStorage.getItem("userId")
        );
        scene.input.mouse?.disableContextMenu();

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
                        this.startLeftDrag(row, col);
                    }
                });
            }
        }

        scene.input.on("pointermove", this.handlePointerMove, this);
        scene.input.on("pointerup", this.stopLeftDrag, this);
        scene.input.on("pointerupoutside", this.stopLeftDrag, this);
    }

    private startLeftDrag(row: number, col: number): void {
        const currentState = this.states[row][col];
        this.dragState = currentState === CellState.MARKED
            ? CellState.EMPTY
            : currentState === CellState.FILLED
                ? CellState.MARKED
                : CellState.FILLED;
        this.draggedCells.clear();
        this.applyDragState(row, col);
    }

    private handlePointerMove(pointer: Phaser.Input.Pointer): void {
        if (this.dragState === null || !pointer.leftButtonDown()) {
            return;
        }

        const col = Math.floor(
            (pointer.worldX - this.boardStartX) / this.CELL_SIZE
        );
        const row = Math.floor(
            (pointer.worldY - this.boardStartY) / this.CELL_SIZE
        );

        if (
            row >= 0 &&
            row < this.puzzle.height &&
            col >= 0 &&
            col < this.puzzle.width
        ) {
            this.applyDragState(row, col);
        }
    }

    private applyDragState(row: number, col: number): void {
        const cellIndex = row * this.puzzle.width + col;
        if (this.draggedCells.has(cellIndex) || this.dragState === null) {
            return;
        }

        this.draggedCells.add(cellIndex);
        const cell = this.cells[row][col];
        this.states[row][col] = this.dragState;

        if (this.dragState === CellState.EMPTY) {
            this.marks[row][col]?.destroy();
            cell.setFillStyle(0xffffff);
        } else if (this.dragState === CellState.FILLED) {
            this.marks[row][col]?.destroy();
            cell.setFillStyle(0xf65cd5);
        } else {
            cell.setFillStyle(0xffffff);
            this.marks[row][col]?.destroy();

            const mark = this.scene.add.text(
                cell.x + this.CELL_SIZE / 2,
                cell.y + this.CELL_SIZE / 2,
                "X",
                {
                    fontSize: "32px",
                    color: "#ff0000"
                }
            );
            mark.setOrigin(0.5);
            this.marks[row][col] = mark;
        }

        void this.checkWin();
    }

    private stopLeftDrag(): void {
        this.dragState = null;
        this.draggedCells.clear();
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