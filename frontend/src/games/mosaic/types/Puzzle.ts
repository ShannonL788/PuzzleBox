export interface Puzzle {
    id: number;
    name: string;

    difficulty: string;
    levelNumber: number;

    width: number;
    height: number;

    solution: number[][];

    colour_grid: (string | null)[][];
}