import type { Puzzle } from "../types/Puzzle";

export default class LabelGenerator {

    public static generateRowLabels(
        puzzle: Puzzle
    ): number[][] {

        return puzzle.solution.map(row => {

            const labels: number[] = [];
            let count = 0;

            for (const cell of row) {

                if (cell === 1) {
                    count++;
                }
                else if (count > 0) {
                    labels.push(count);
                    count = 0;
                }
            }

            if (count > 0) {
                labels.push(count);
            }

            return labels.length > 0 ? labels : [0];
        });
    }

    public static generateColumnLabels(
        puzzle: Puzzle
    ): number[][] {

        const labels: number[][] = [];

        for (let col = 0; col < puzzle.width; col++) {

            const columnLabels: number[] = [];
            let count = 0;

            for (let row = 0; row < puzzle.height; row++) {

                if (puzzle.solution[row][col] === 1) {
                    count++;
                }
                else if (count > 0) {
                    columnLabels.push(count);
                    count = 0;
                }
            }

            if (count > 0) {
                columnLabels.push(count);
            }

            labels.push(
                columnLabels.length > 0
                    ? columnLabels
                    : [0]
            );
        }

        return labels;
    }
}