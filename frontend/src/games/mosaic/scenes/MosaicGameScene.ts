import Phaser from "phaser";
import Board from "../engine/Board";
import LabelGenerator from "../engine/LabelGenerator";
import LabelRenderer from "../engine/LabelRenderer";

export default class MosaicGameScene extends Phaser.Scene {
    constructor() {
        super("MosaicGame");
    }

    create() {

        this.cameras.main.setBackgroundColor("#ffffff");

        const puzzle = JSON.parse(
            sessionStorage.getItem(
                "currentPuzzle"
            )!
        );

        const cluePadding = 80;

        const maxBoardSize = 600;

        const cellSize = Math.floor(
            maxBoardSize /
            Math.max(
                puzzle.width,
                puzzle.height
            )
        );

        const boardWidth =
            puzzle.width * cellSize;

        const boardHeight =
            puzzle.height * cellSize;

        const boardAreaWidth = 700;
        const boardAreaHeight = 700;

        const startX =
            cluePadding +
            (boardAreaWidth - boardWidth) / 2;

        const startY =
            cluePadding +
            (boardAreaHeight - boardHeight) / 2;

        const rowHints =
            LabelGenerator.generateRowLabels(puzzle);

        const columnHints =
            LabelGenerator.generateColumnLabels(puzzle);

        LabelRenderer.renderRowLabels(
            this,
            rowHints,
            startX,
            startY,
            cellSize
        );

        LabelRenderer.renderColumnLabels(
            this,
            columnHints,
            startX,
            startY,
            cellSize
        );

        new Board(
            this,
            puzzle,
            startX,
            startY,
            cellSize
        );

        console.log(puzzle);
    }
}