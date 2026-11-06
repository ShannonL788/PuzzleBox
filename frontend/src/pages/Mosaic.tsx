import MosaicGame from "../games/mosaic/main.tsx";
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getPuzzle } from "../services/mosaicService";
import type { Puzzle } from "../games/mosaic/types/Puzzle";
import bgImage from "../assets/cozy-pixel-art-scene-depicting-260nw-2579335231.webp";

export default function Mosaic() {
    const { difficulty, level } = useParams();
    const [puzzle, setPuzzle] =
        useState<Puzzle | null>(null);

    useEffect(() => {

        async function loadPuzzle() {

            const result =
                await getPuzzle(
                    difficulty ?? "easy",
                    Number(level ?? "1")
                );

            setPuzzle(result);

            sessionStorage.setItem(
                "currentPuzzle",
                JSON.stringify(result)
            );
        }

        loadPuzzle();

    }, [difficulty]);

    if (!puzzle) {
        return <div>Loading puzzle...</div>;
    }

    sessionStorage.setItem(
        "difficulty",
        difficulty ?? "easy"
    );

    sessionStorage.setItem(
        "level",
        level ?? "1"
    );

    let rows = 10;
    let cols = 10;

    if (difficulty === "medium") {
        rows = 20;
        cols = 20;
    }

    if (difficulty === "hard") {
        rows = 30;
        cols = 30;
    }

    const cellSize = Math.floor(
        700 / Math.max(rows, cols)
    );

    const boardWidth = cols * cellSize;
    const boardHeight = cols * cellSize;

    return (
        <div style={styles.page}>
            <div style={styles.gameLayout}>
                <h1 style={styles.pageTitle}>Mosaic Puzzle</h1>
                <p>Difficulty: {difficulty}</p>

                <p>Grid Size: {rows} x {cols}</p>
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
        minHeight: "100vh",
        background: "radial-gradient(circle at center,#f8ebff, #ede4ff)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Fredoka, sans-serif"

        // backgroundImage: `url(${bgImage})`,
        // backgroundSize: "100% 100%",
        // backgroundRepeat: "no-repeat",
    },
    gameLayout: {
        display: "flex",
        flexDirection: "column",
        gap: "3rem",
        marginRight: "200px"
    },
    pageTitle: {
        fontSize: "3rem",
        fontWeight: "800",

    },
    gameBoard: {
        background: "white",
        border: "4px solid #6f5ca3",
        padding: "35px",
        borderRadius: "20px",

        width: "770px",
        height: "770px",

        overflow: "hidden",

        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    }
}