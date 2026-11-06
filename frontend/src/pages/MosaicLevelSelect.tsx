import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";

import {
    getCompletedPuzzles,
    getLevels
} from "../services/mosaicService";

export default function MosaicLevelSelect() {

    const { difficulty } = useParams();

    const [levels, setLevels] =
        useState<any[]>([]);

    const [completedLevels, setCompletedLevels] =
        useState<number[]>([]);

    useEffect(() => {

        async function loadData() {

            const levelData =
                await getLevels(
                    difficulty!
                );

            setLevels(levelData);

            const userId = 1;

            const completed =
                await getCompletedPuzzles(
                    userId
                );

            setCompletedLevels(
                completed.map(
                    (puzzle: any) =>
                        puzzle.puzzle_id
                )
            );
        }

        loadData();

    }, [difficulty]);

    return (
        <div style={styles.page}>

            <h1>
                {difficulty?.toUpperCase()} Levels
            </h1>

            <div style={styles.levelGrid}>

                {levels.map((level) => {

                    const completed =
                        completedLevels.includes(
                            level.id
                        );

                    const previousLevel =
                        levels.find(
                            p =>
                                p.level_number ===
                                level.level_number - 1
                        );

                    const unlocked =
                        level.level_number === 1 ||
                        completedLevels.includes(
                            previousLevel?.id
                        );

                    return (

                        <Link
                            key={level.id}
                            to={
                                unlocked
                                    ? `/mosaic/${difficulty}/${level.level_number}`
                                    : "#"
                            }
                            style={{
                                ...styles.levelCard,
                                opacity:
                                    unlocked
                                        ? 1
                                        : 0.5,
                                pointerEvents:
                                    unlocked
                                        ? "auto"
                                        : "none"
                            }}
                        >

                            {completed
                                ? `✅ Level ${level.level_number}`
                                : unlocked
                                    ? `🧩 Level ${level.level_number}`
                                    : `🔒 Level ${level.level_number}`
                            }

                        </Link>
                    );

                })}

            </div>

        </div>
    );
}

const styles = {

    page: {
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column" as const,
        alignItems: "center",
        paddingTop: "4rem",
        background:
            "radial-gradient(circle at center,#f8ebff,#ede4ff)"
    },

    levelGrid: {
        display: "grid",
        gridTemplateColumns:
            "repeat(3, 200px)",
        gap: "1rem"
    },

    levelCard: {
        textDecoration: "none",
        color: "#000",
        background: "white",
        padding: "2rem",
        borderRadius: "16px",
        border: "3px solid #6f5ca3",
        textAlign: "center" as const,
        fontWeight: "bold"
    }
};