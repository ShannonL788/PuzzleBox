import bcrypt from "bcrypt";
import pool from "../config/database.js";
import jwt from "jsonwebtoken";
import config from "../config/auth.config.js"

/* 
 * Register a new user
 * This function:
 * 1. Receives user information from the frontend
 * 2. Hashes the user's password
 * 3. Stores the user in the database
 * 4. Returns a success message
 */
export async function register(req, res) {
    try {
        await pool.query(
            `
            INSERT INTO users
            (username, email, password_hash)
            VALUES ($1, $2, $3)
            `,
            [
                req.body.username,
                req.body.email,
                bcrypt.hashSync(req.body.password, 8)
            ]
        );

        res.send({
            message: "User was registered successfully!"
        });
    } catch (err) {
        res.status(500).send({
            message: err.message
        });
    }
}

/*
 * Log in an existing user
 * This function:
 * 1. Looks up the username in the database
 * 2. Verifies the submitted password
 * 3. Creates a JWT token
 * 4. Returns the user information and token
 */
export async function login(req,res) {
    try {
        const result = await pool.query(
            `
            SELECT *
            FROM users
            WHERE LOWER(username) = LOWER($1)
            `,
            [req.body.username]
        );

        const user = result.rows[0];

        if (!user) {
            return res.status(404).send({
                message: "User Not Found."
            });
        }

        const passwordIsValid = bcrypt.compareSync(
            req.body.password,
            user.password_hash
        );

        if(!passwordIsValid) {
            return res.status(401).send({
                accessToken: null,
                message: "Invalid Password!"
            });
        }

        const token = jwt.sign(
            { id: user.id },
            config.secret,
            {
                expiresIn: 86400
            }
        );

        res.status(200).send({
            id: user.id,
            username: user.username,
            email: user.email,
            accessToken: token
        });
    } catch (err) {
        res.status(500).send({
            message: err.message
        });
    }
}