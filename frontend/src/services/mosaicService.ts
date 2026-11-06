import type { Puzzle } from "../games/mosaic/types/Puzzle";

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

    await fetch(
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
}

export async function getCompletedPuzzles(
    userId: number
) {

    const response = await fetch(
        `http://localhost:3000/api/mosaic/completed/${userId}`
    );

    if (!response.ok) {
        throw new Error(
            "Failed to load completed puzzles"
        );
    }

    return response.json();
}

export async function getLevels(
    difficulty: string
) {

    const response =
        await fetch(
            `http://localhost:3000/api/mosaic/levels/${difficulty}`
        );

    return response.json();
}