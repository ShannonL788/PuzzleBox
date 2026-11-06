import { useState, type SubmitEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import AuthService from "../services/auth-service.ts";
import bgImage from "../assets/background.png";
import puzzleBox from "../assets/puzzlebox.png";

export default function Login() {
    // Stores the username + password entered by the user
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    // Stores errors that should be displayed
    const [error, setError] = useState("");

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Handles form submission when the user clicks the login button
    async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault(); // Prevents browser from perfoming a normal page refresh
        setError(""); // Clear any previous error messages
        setLoading(true);

        try {
            // Attempt login using the authentication service
            const user =
                await AuthService.login(
                    username,
                    password
                );

            localStorage.setItem(
                "userId",
                user.id.toString()
            );

            navigate("/dashboard", {
                replace: true
            });
        } catch (err: unknown) {
            // Check if error originated from Axios
            if (axios.isAxiosError<{ message?: string }>(err)) {
                // Display returned error message if exists or fallback message
                setError(
                    err.response?.data?.message ??
                    (err.response
                        ? "Login failed. Check your username and password."
                        : "Could not connect to the server.")
                );
            } else {
                // Handle non-Axios errors
                setError(err instanceof Error ? err.message : "Something went wrong.");
            }
        } finally {
            setLoading(false);
        }
    }

    return (

        <div style={styles.page}>
            <div style={styles.titleArea}>
                <img
                    src={puzzleBox}
                    alt="PuzzleBox Logo"
                    style={styles.titleImage}
                />
            </div>
            <div style={styles.wrap}>
                <div style={styles.card}>
                    <div style={styles.cardHeader}>
                        <h1>Join PuzzleBox 🎉</h1>
                        <p>Continue your puzzle adventure</p>
                    </div>
                    <form
                        style={styles.form}
                        onSubmit={handleSubmit}
                    >
                        <input
                            id="username"
                            style={styles.input}
                            type="text"
                            value={username}
                            // Update username state whenever user types
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Username"
                            // Autofill for saved usernames
                            autoComplete="username"
                            required
                        />

                        <input
                            id="password"
                            style={styles.input}
                            type="password"
                            value={password}
                            // Update password state whenever user types
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                            // Autofill for saved passwords
                            autoComplete="current-password"
                            required
                        />

                        <button type="submit" style={styles.loginButton} disabled={loading}>
                            {loading ? "Logging in..." : "Log in"}
                        </button>

                        {error && <p role="alert">{error}</p>}

                        <p>Dont have an account?{""}
                            <Link to="/register">Sign Up.</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
}

const styles = {
    page: {
        fontFamily: "system-ui, sans-serif",
        minHeight: "100vh",
        width: "100%",
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
    },
    titleArea: {
        display: "flex",
        justifyContent: "center",
    },
    titleImage: {
        maxWidth: "1000px",
        marginTop: "50px",
        marginBottom: "50px",
    },
    wrap: {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    card: {
        width: "500px",
        backgroundColor: "rgba(255, 255, 255, 1)",
        padding: "40px",
        borderRadius: "20px",
    },
    cardHeader: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
    },
    form: {
        display: "flex",
        flexDirection: "column",
    },
    input: {
        color: "black",
        height: 40,
        borderRadius: 5,
        marginBottom: 20,
        fontSize: 18,
        padding: "5px 10px",
    },
    loginButton: {
        marginTop: 12,
        height: 50,
        borderRadius: 20,
        width: 400,
        cursor: "pointer",
        background:
            "radial-gradient(900px 500px at 15% 10%, rgb(27, 141, 80), transparent 60%)," +
            "radial-gradient(900px 500px at 85% 15%, rgb(92, 150, 84), transparent 60%)",
        fontWeight: 700,
        fontSize: 20,
        color: "white",
        border: "none",
    },
} as const;