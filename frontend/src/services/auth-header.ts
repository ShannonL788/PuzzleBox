// Generates the authentication header required for protected API requests.
export default function authHeader() {
    // Retrieves the stored user information from localStorage
    const userStr = localStorage.getItem("user");
    let user = null;
    if (userStr) {
        user = JSON.parse(userStr); // Converts the JSON string back to a JavaScript object
    }

    if (user && user.accessToken) {
        return { 'x-access-token': user.accessToken };
    } else {
        return { };
    }
}