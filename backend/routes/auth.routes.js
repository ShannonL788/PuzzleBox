import { register, login } from "../controllers/auth.controllers.js";
import { checkDuplicateUsernameOrEmail } from "../middleware/verifySignUp.js";

// 
export default function (app) {
    // Creates a new user
    // 1. checkDuplicateUsernameOrEmail - For duplicates
    // 2. register() - Hash password, insert into database, return success message
    app.post(
        "/api/auth/register", checkDuplicateUsernameOrEmail, register
    );

    // Authenticates an existing user
    // 1. login() - Find user in database, verify password, generate token, return user details and token
    app.post(
        "/api/auth/login", login
    );
}
