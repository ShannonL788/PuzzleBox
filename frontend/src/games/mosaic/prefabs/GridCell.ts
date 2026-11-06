export const CellState = {
    EMPTY: 0,
    FILLED: 1,
    MARKED: 2
} as const;

export type CellState =
    typeof CellState[keyof typeof CellState];
