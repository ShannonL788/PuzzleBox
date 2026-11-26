import jwt from "jsonwebtoken";
import config from "../config/auth.config.js";

// Middleware that verifies a user's JWT
export function verifyToken(req, res, next) {
    // Retrieve the token from the request headers.
    let token = req.headers["x-access-token"];

    // Without a token, block user from accessing protected routes
    if(!token) {
        return res.status(403).send({
            message: "No token provided!"
        });
    }

    // Verify the token using the application's secret
    jwt.verify(
        token,
        config.secret,
        (err, decoded) => {
            // Token verification failed
            if (err) {
                return res.status(401).send({
                    message: "Unauthorized!",
                });
            }
            // Save the authenticated user's ID on the request object
            req.userId = decoded.id;

            // Token is valid - continue
            next();
        }
    );
};

