import { CellState } from "../prefabs/GridCell.ts";

export default class WinChecker {
    public static checkWin(
        states: CellState[][],
        solution: number[][]
    ): boolean {
        for (let row = 0; row < solution.length; row++) {
            for(let col = 0; col < solution[row].length; col++) {
                const solutionFilled = solution[row][col] === 1;

                const playerFilled = states[row][col] === CellState.FILLED;

                if (solutionFilled !== playerFilled) {
                    return false;
                }
            }
        }
        return true;
    }
}