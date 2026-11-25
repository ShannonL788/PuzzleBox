import MosaicGame from "../games/mosaic/main.tsx";
import { Navigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    getCompletedPuzzles,
    getLevels,
    getPuzzle,
    isMosaicLevelUnlocked
} from "../services/mosaicService";
import type { Puzzle } from "../games/mosaic/types/Puzzle";
import bgImage from "../assets/3433243.webp"

export default function Mosaic() {
    const { difficulty, level } = useParams();
    const [puzzle, setPuzzle] =
        useState<Puzzle | null>(null);
    const [locked, setLocked] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadPuzzle() {
            setPuzzle(null);
            setLocked(false);
            setError("");

            try {
                const userId = Number(localStorage.getItem("userId"));
                const levelNumber = Number(level);

                if (!Number.isInteger(userId) || userId < 1) {
                    throw new Error("Please log in to play mosaic puzzles.");
                }
                if (!Number.isInteger(levelNumber) || levelNumber < 1) {
                    throw new Error("Invalid puzzle level.");
                }

                const levelDifficulty = difficulty ?? "easy";
                const [levels, completed] = await Promise.all([
                    getLevels(levelDifficulty),
                    getCompletedPuzzles(userId)
                ]);
                const completedIds = new Set(
                    completed.map((puzzle) => puzzle.puzzle_id)
                );

                if (!isMosaicLevelUnlocked(levels, completedIds, levelNumber)) {
                    if (!cancelled) {
                        setLocked(true);
                    }
                    return;
                }

                const result = await getPuzzle(levelDifficulty, levelNumber);

                if (!cancelled) {
                    setPuzzle(result);
                    sessionStorage.setItem(
                        "currentPuzzle",
                        JSON.stringify(result)
                    );
                    sessionStorage.setItem("difficulty", levelDifficulty);
                    sessionStorage.setItem("level", String(levelNumber));
                }
            } catch (loadError) {
                if (!cancelled) {
                    setError(
                        loadError instanceof Error
                            ? loadError.message
                            : "Failed to load puzzle."
                    );
                }
            }
        }

        void loadPuzzle();

        return () => {
            cancelled = true;
        };
    }, [difficulty, level]);

    if (locked) {
        return <Navigate to={`/levels/${difficulty ?? "easy"}`} replace />;
    }

    if (error) {
        return <div role="alert">{error}</div>;
    }

    if (!puzzle) {
        return <div>Loading puzzle...</div>;
    }

    let rows = 10;
    let cols = 10;

    if (difficulty === "medium") {
        rows = 15;
        cols = 15;
    }

    if (difficulty === "hard") {
        rows = 20;
        cols = 20;
    }

    const cellSize = Math.floor(
        700 / Math.max(rows, cols)
    );

    const boardWidth = cols * cellSize;
    const boardHeight = cols * cellSize;

    return (
        <div style={styles.page}>
            <div style={styles.gameLayout}>
                <div style={styles.sidebar}>
                    <h1 style={styles.pageTitle}>🧩 Mosaic</h1>

                    <h2>Level {level}</h2>

                    <p>Difficulty: {difficulty}</p>
                    <p>Grid: {rows} x {cols}</p>
                </div>
            </div>

            <div
                style={{
                    ...styles.gameBoard,
                    width: `${boardWidth + 70}px`,
                    height: `${boardHeight + 70}px`
                }}
            ><MosaicGame /></div>
        </div>
    );
}

const styles = {
    page: {
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",

        backgroundImage: `linear-gradient(rgba(0,0,0,0.45),rgba(0,0,0,0.45)),url(${bgImage})`,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
    },
    gameLayout: {
        display: "flex",
        flexDirection: "column" as const,
        gap: "3rem",
        marginRight: "80px"
    },
    pageTitle: {
        fontSize: "3rem",
        fontWeight: "800",

        color: "#d75dff",

        textShadow:
            "0 0 10px #a937ce",

        marginBottom: "20px"

    },
    gameBoard: {
        background: "rgba(255,255,255,0.12)",

        backdropFilter: "blur(8px)",

        border: "2px solid rgba(246, 92, 213, 0.5)",

        boxShadow:
            "0 0 30px rgba(246, 92, 213, 0.5)",

        padding: "35px",
        borderRadius: "20px",

        overflow: "hidden",

        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    },
    sidebar: {
        width: "280px",

        background: "rgba(255,255,255,0.08)",

        backdropFilter: "blur(8px)",

        border: "1px solid rgba(255,255,255,0.2)",

        borderRadius: "20px",

        padding: "2rem",

        color: "white",

        boxShadow:
            "0 0 20px rgba(139,92,246,0.3)"
    }
}