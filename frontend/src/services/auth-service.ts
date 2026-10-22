import axios from 'axios';

// Load the API URL from environment variables (.env)
const API_URL = import.meta.env.VITE_API_URL;

function authUrl(endpoint: string): string {
    if (!API_URL) {
        throw new Error("VITE_API_URL is not configured.");
    }

    const baseUrl = API_URL.endsWith("/") ? API_URL : `${API_URL}/`;
    return new URL(endpoint, baseUrl).toString();
}

// Authentication service class for handling all authentication API calls:
// login, registration, logout, and getting stored user information.
class AuthService {
    /* 
     * Sends user credentials to the backend.
     * The backend should:
     * 1. Verify the username exists
     * 2. Compare the password against the stored hash
     * 3. Generate a JWT token if valid
     * 4. Return user information and access token to the frontend
     */
    login(username: string, password: string){
        return axios
            .post(authUrl("api/auth/login"), {
                username,
                password
            })
            .then(response => {
                // Check if the backend returned an access token
                if(response.data.accessToken) {
                    // Store the user information and access token in localStorage for session persistence
                    localStorage.setItem("user", JSON.stringify(response.data));
                }

                // Return the response data to the caller (frontend component)
                // Example response:
                // {
                //   id: 1,
                //   username: "shannon",
                //   email: "user@email.com",
                //   accessToken: "jwt_token_here"
                // }
                return response.data;
            });
    }

    /*
     * Removes the user's information from localStorage, logging them out.
     * After this method is called:
     * 1. The stored JWT token is removed
     * 2. Protected routes will be inaccessible
     */
    logout() {
        localStorage.removeItem("user");
    }

    /*
     * Sends new user information to the backend to register a new account.
     * The backend should:
     * 1. Validate the data - check the username, and email are unique,
     * 2. Hash the password using bcrypt
     * 3. Save the user in POSTGRESQL database
     * 4. Return a success messaage
     */ 
    register(username: string, email: string, password: string) {
        return axios.post(authUrl("api/auth/register"), {
            username,
            email,
            password
        });
    }

    /* 
     * Retrieves the current user from localStorage.
     * Returns:
     * - User object if found
     * - null if not found
     */
    getCurrentUser() {
        const userStr = localStorage.getItem("user");
        if (userStr) return JSON.parse(userStr);

        return null;
    }
}

export default new AuthService();