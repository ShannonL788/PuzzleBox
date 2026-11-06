import pool from "../config/database.js";

export const getPuzzle = async (
    req,
    res
) => {

    try {

        const {
            difficulty,
            level
        } = req.params;

        const result =
            await pool.query(
                `
                SELECT *
                FROM mosaic
                WHERE difficulty = $1
                AND level_number = $2
                `,
                [
                    difficulty,
                    level
                ]
            );

        if (result.rows.length === 0) {

            return res.status(404).json({
                message: "Puzzle not found"
            });

        }

        return res.json(
            result.rows[0]
        );

    } catch (error) {

        console.error(error);

        return res.status(500).json({
            message: "Server error"
        });

    }
};

export const completePuzzle = async (
    req,
    res
) => {

    try {

        const {
            userId,
            puzzleId
        } = req.body;

        await pool.query(
            `
            INSERT INTO completed_mosaic_level
            (
                user_id,
                puzzle_id
            )
            VALUES ($1, $2)
            ON CONFLICT
            (
                user_id,
                puzzle_id
            )
            DO NOTHING
            `,
            [
                userId,
                puzzleId
            ]
        );

        res.json({
            success: true
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message: "Failed to save completion"
        });

    }
};

export const getCompletedPuzzles =
    async (
        req,
        res
    ) => {

        const userId =
            req.params.userId;

        const result =
            await pool.query(
                `
            SELECT puzzle_id
            FROM completed_mosaic_level
            WHERE user_id = $1
            `,
                [userId]
            );

        res.json(
            result.rows
        );
    };

export const getLevelsByDifficulty =
async (req, res) => {

    try {

        const { difficulty } =
            req.params;

        const result =
            await pool.query(
                `
                SELECT
                    id,
                    level_number,
                    name
                FROM mosaic
                WHERE difficulty = $1
                ORDER BY level_number
                `,
                [difficulty]
            );

        res.json(
            result.rows
        );

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
                "Failed to load levels"
        });

    }
};