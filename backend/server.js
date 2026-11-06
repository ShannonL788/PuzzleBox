import "./config/database.js";
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js"
import mosaicRoutes from "./routes/mosaic.js"

const app = express();

// Enable CORS to allow frontend to interact with the backend
app.use(cors());

// Parse requests of content-type - application/json
app.use(express.json());
// Parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

authRoutes(app);
mosaicRoutes(app);

// Simple route
app.get("/", (req, res) => {
  res.send("Hello, Express!");
});

// Set port, listen for requests
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});