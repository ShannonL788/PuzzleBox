import pool from "../config/database.js";

// Middleware that checks whether a username or email already exists in the database
export async function checkDuplicateUsernameOrEmail(req, res, next) {
    try {
        // Search the users table for username (supplied in the array)
        const usernameResult = await pool.query(
            "SELECT id FROM users WHERE username = $1",
            [req.body.username]
        );
        // If rows were returned, the username already exists
        if (usernameResult.rows.length > 0) {
            return res.status(400).send({
                message: "Failed! Username is already in use!"
            });
        }

        // Search the users table for email (supplied in the array)
        const emailResult = await pool.query(
            "SELECT id FROM users WHERE email = $1",
            [req.body.email]
        );
        // If rows were returned, the username already exists
        if (emailResult.rows.length > 0) {
            return res.status(400).send({
                message: "Failed! Email is already in use!"
            });
        }
        // Username + email don't exist, continue
        next();
    } catch (err) {
        res.status(500).send({
            message: err.message
        });
    }
}