import type { Puzzle } from "../games/mosaic/types/Puzzle";

export interface MosaicLevel {
    id: number;
    level_number: number;
    name: string;
}

export interface CompletedMosaicPuzzle {
    puzzle_id: number;
}

export function isMosaicLevelUnlocked(
    levels: MosaicLevel[],
    completedPuzzleIds: Set<number>,
    levelNumber: number
): boolean {
    const levelIndex = levels.findIndex(
        (level) => level.level_number === levelNumber
    );

    return levelIndex !== -1 &&
        levels
            .slice(0, levelIndex)
            .every((level) => completedPuzzleIds.has(level.id));
}

export async function getPuzzle(
    difficulty: string,
    level: number
): Promise<Puzzle> {

    const response = await fetch(
        `http://localhost:3000/api/mosaic/${difficulty}/${level}`
    );

    if (!response.ok) {
        throw new Error("Failed to load puzzle");
    }

    return response.json();
}

export async function completePuzzle(
    userId: number,
    puzzleId: number
) {

    const response = await fetch(
        "http://localhost:3000/api/mosaic/complete",
        {
            method: "POST",

            headers: {
                "Content-Type":
                    "application/json"
            },

            body: JSON.stringify({
                userId,
                puzzleId
            })
        }
    );

    if (!response.ok) {
        throw new Error("Failed to save puzzle completion");
    }
}

export async function getCompletedPuzzles(
    userId: number
): Promise<CompletedMosaicPuzzle[]> {

    const response = await fetch(
        `http://localhost:3000/api/mosaic/completed/${userId}`
    );

    if (!response.ok) {
        throw new Error(
            "Failed to load completed puzzles"
        );
    }

    return response.json() as Promise<CompletedMosaicPuzzle[]>;
}

export async function getLevels(
    difficulty: string
): Promise<MosaicLevel[]> {

    const response =
        await fetch(
            `http://localhost:3000/api/mosaic/levels/${difficulty}`
        );

    if (!response.ok) {
        throw new Error("Failed to load mosaic levels");
    }

    return response.json() as Promise<MosaicLevel[]>;
}