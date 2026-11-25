import Phaser from "phaser";
import Board from "../engine/Board";
import LabelGenerator from "../engine/LabelGenerator";
import LabelRenderer from "../engine/LabelRenderer";

export default class MosaicGameScene extends Phaser.Scene {
    constructor() {
        super("MosaicGame");
    }

    create() {

        const puzzle = JSON.parse(
            sessionStorage.getItem("currentPuzzle")!
        );

        const rowHints =
            LabelGenerator.generateRowLabels(puzzle);

        const columnHints =
            LabelGenerator.generateColumnLabels(puzzle);

        const maxColumnHintLength = Math.max(
            ...columnHints.map(
                (hint: number[]) => hint.length
            )
        );

        const maxRowHintLength = Math.max(
            ...rowHints.map(
                (hint: number[]) => hint.length
            )
        );

        // Space reserved for clues
        const leftClueSpace =
            30 + maxRowHintLength * 25;

        const topClueSpace =
            30 + maxColumnHintLength * 25;

        // Available space for the actual grid
        const gridAreaSize = 650;

        const cellSize = Math.floor(
            gridAreaSize /
            Math.max(
                puzzle.width,
                puzzle.height
            )
        );

        const boardWidth =
            puzzle.width * cellSize;

        const boardHeight =
            puzzle.height * cellSize;

        // Center board + clues within scene
        const totalWidth =
            leftClueSpace + boardWidth;

        const totalHeight =
            topClueSpace + boardHeight;

        const startX =
            (800 - totalWidth) / 2 +
            leftClueSpace;

        const startY =
            (800 - totalHeight) / 2 +
            topClueSpace;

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
    }
}
