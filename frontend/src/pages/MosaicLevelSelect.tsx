import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";

import {
    getCompletedPuzzles,
    getLevels,
    isMosaicLevelUnlocked,
    type MosaicLevel
} from "../services/mosaicService";

export default function MosaicLevelSelect() {

    const { difficulty } = useParams();

    const [levels, setLevels] = useState<MosaicLevel[]>([]);

    const [completedLevelIds, setCompletedLevelIds] =
        useState<Set<number>>(() => new Set());
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let cancelled = false;

        async function loadData() {
            setLoading(true);
            setError("");

            try {
                const userId = Number(localStorage.getItem("userId"));

                if (!Number.isInteger(userId) || userId < 1) {
                    throw new Error("Please log in to view your puzzle progress.");
                }

                const [levelData, completed] = await Promise.all([
                    getLevels(difficulty ?? "easy"),
                    getCompletedPuzzles(userId)
                ]);

                if (!cancelled) {
                    setLevels(levelData);
                    setCompletedLevelIds(
                        new Set(completed.map((puzzle) => puzzle.puzzle_id))
                    );
                }
            } catch (loadError) {
                if (!cancelled) {
                    setError(
                        loadError instanceof Error
                            ? loadError.message
                            : "Failed to load puzzle levels."
                    );
                }
            } finally {
                if (!cancelled) {
                    setLoading(false);
                }
            }
        }

        void loadData();

        return () => {
            cancelled = true;
        };
    }, [difficulty]);

    return (
        <div style={styles.page}>

            <h1>
                {difficulty?.toUpperCase()} Levels
            </h1>

            {loading ? (
                <p>Loading levels...</p>
            ) : error ? (
                <p role="alert">{error}</p>
            ) : levels.length === 0 ? (
                <p>No levels are available yet.</p>
            ) : (
                <div style={styles.levelGrid}>

                    {levels.map((level) => {

                        const completed = completedLevelIds.has(level.id);
                        const unlocked = isMosaicLevelUnlocked(
                            levels,
                            completedLevelIds,
                            level.level_number
                        );

                        const cardStyle = {
                            ...styles.levelCard,
                            opacity: unlocked ? 1 : 0.5
                        };
                        const label = completed
                            ? `✅ Level ${level.level_number}`
                            : unlocked
                                ? `🧩 Level ${level.level_number}`
                                : `🔒 Level ${level.level_number}`;

                        return unlocked ? (
                            <Link
                                key={level.id}
                                to={`/mosaic/${difficulty}/${level.level_number}`}
                                style={cardStyle}
                            >
                                {label}
                            </Link>
                        ) : (
                            <div
                                key={level.id}
                                aria-disabled="true"
                                style={cardStyle}
                            >
                                {label}
                            </div>
                        );
                    })}

                </div>
            )}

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