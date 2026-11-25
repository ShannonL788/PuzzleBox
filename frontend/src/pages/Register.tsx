import { useState, type SubmitEvent } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import AuthService from "../services/auth-service.ts";
import leftImage from "../assets/Screenshot 2026-11-06 223855.png";

export default function Register() {
    // Stores the email, username + password entered by the user
    const [email, setEmail] = useState("");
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
            await AuthService.register(username, email, password);
            navigate("/dashboard", { replace: true });
        } catch (err: unknown) {
            // Check if error originated from Axios
            if (axios.isAxiosError<{ message?: string }>(err)) {
                // Display returned error message if exists or fallback message
                setError(
                    err.response?.data?.message ??
                    (err.response
                        ? "Registration failed. Check your username and password."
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
            <div style={styles.glowyThing}>
                <div style={styles.wrap}>
                    <div style={styles.imageArea}>
                        <img
                            src={leftImage}
                            alt="Gaming preview"
                            style={styles.image}
                        />
                    </div>

                    <div style={styles.formArea}>
                        <div style={styles.card}>
                            <h1>Join PuzzleBox</h1>
                            <p>Start your puzzle adventure today!</p>
                            <form
                                style={styles.form}
                                onSubmit={handleSubmit}
                            >
                                <input
                                    id="email"
                                    style={styles.input}
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Email"
                                    autoComplete="email"
                                    required
                                />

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

                                <button type="submit" style={styles.registerButton}>
                                    Sign Up
                                </button>

                                {error && <p style={styles.error}>{error}</p>}

                                <p style={styles.login}>
                                    Already have an account?{" "}
                                    <Link to="/" style={styles.link}>
                                        Login
                                    </Link>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

const styles = {
    page: {
        height: "100vh",
        background: `linear-gradient(180deg, ${"#211F31"} 0%, ${"#603FFF"} 70%)`,
    },
    glowyThing: {
        position: "absolute",
        inset: 0,
        background:
            "radial-gradient(900px 500px at 65% 10%, rgba(176, 46, 199, 0.41), transparent 60%)," +
            "radial-gradient(900px 500px at 100% 100%, #35d9f27a, transparent 60%)",
    },
    wrap: {
        display: "flex",
        width: "100%",
        height: "100%"
    },
    imageArea: {
        width: "50%",
        height: "100%",
        overflow: "hidden"
    },
    image: {
        width: "100%",
        height: "100%",
        objectFit: "cover" as const,
        display: "block"
    },
    formArea: {
        width: "50%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
    },
    card: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "440px",
        maxWidth: "85%",
        background: "rgba(255,255,255,0.08)",
        border: "1px solid #f9f4f42a",
        padding: "50px",
        borderRadius: "16px",
        color: "#35D8F2",
    },
    form: {
        display: "flex",
        flexDirection: "column",
    },
    input: {
        color: "black",
        width: 400,
        height: 40,
        borderRadius: 5,
        marginBottom: 20,
        fontSize: 18,
        padding: "5px 10px",
    },
    registerButton: {
        height: 46,
        borderRadius: 12,
        border: "none",
        background: "#35D8F2",
        color: "#fff",
        fontWeight: 700,
        cursor: "pointer",
    },
    error: {
        color: "#000000ff",
        background: "#fd8ea4ff",
        border: "1px solid #fd8ea4ff",
        padding: "8px 10px",
        borderRadius: 10,
        margin: "15px 0 0 0",
        fontSize: 14,
    },
    login: {
        color: "white",
        fontSize: 14,
        textAlign: "center",
    },
    link: {
        color: "#88b4f9ff",
        fontWeight: 700,
    }
} as const;